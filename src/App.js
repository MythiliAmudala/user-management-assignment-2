import { useEffect, useState } from "react";
import "./App.css";
import UserCard from "./components/UserCard";
import UserForm from "./components/UserForm";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch users from API
  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        // Ensure every user has address and company keys (defensive)
        const normalized = data.map((u) => ({
          ...u,
          address: u.address || { street: "", suite: "", city: "", zipcode: "" },
          company: u.company || { name: "" },
        }));
        setUsers(normalized);
      })
      .catch((err) => console.error("Error fetching users:", err))
      .finally(() => setLoading(false));
  }, []);

  // Add User
  const addUser = (newUser) => {
    const username =
      newUser.username ||
      (newUser.email ? newUser.email.split("@")[0] : (newUser.name || "").toLowerCase().replace(/\s+/g, ""));
    const userObj = {
      ...newUser,
      id: Date.now(),
      username,
      address: newUser.address || { street: "", suite: "", city: "", zipcode: "" },
      company: newUser.company || { name: "" },
    };
    setUsers((prev) => [...prev, userObj]);
    setEditingUser(null);
  };

  // Update User
  const updateUser = (updatedUser) => {
    // make sure address/company exist
    const normalized = {
      ...updatedUser,
      address: updatedUser.address || { street: "", suite: "", city: "", zipcode: "" },
      company: updatedUser.company || { name: "" },
    };
    setUsers((prev) => prev.map((u) => (u.id === normalized.id ? normalized : u)));
    setEditingUser(null);
  };

  // Delete User
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    if (editingUser && editingUser.id === id) setEditingUser(null);
  };

  return (
    <div className="App">
      <h1>User Management</h1>

      <UserForm
        addUser={addUser}
        updateUser={updateUser}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />

      {loading ? (
        <div className="loading-wrapper">
          <div className="lds-ring"><div></div><div></div><div></div><div></div></div>
          <p>Loading users...</p>
        </div>
      ) : (
        <div className="user-list">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={() => setEditingUser(user)}
              onDelete={() => deleteUser(user.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
