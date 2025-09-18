import { useEffect, useState } from "react";
import "./index.css";

const initialState = {
  id: null,
  username: "",
  name: "",
  email: "",
  phone: "",
  website: "",
  address: { street: "", suite: "", city: "", zipcode: "" },
  company: { name: "" },
};

function UserForm({ addUser, updateUser, editingUser, setEditingUser }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingUser) {
      setFormData({
        id: editingUser.id ?? null,
        username: editingUser.username ?? "",
        name: editingUser.name ?? "",
        email: editingUser.email ?? "",
        phone: editingUser.phone ?? "",
        website: editingUser.website ?? "",
        address: editingUser.address ?? { ...initialState.address },
        company: editingUser.company ?? { ...initialState.company },
      });
    } else {
      setFormData(initialState);
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // support nested names like "address.street" or "company.name"
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    if (editingUser) {
      updateUser(formData);
    } else {
      addUser(formData);
    }

    setFormData(initialState);
  };

  const handleCancel = () => {
    setEditingUser(null);
    setFormData(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <input
        type="text"
        name="name"
        placeholder="Name *"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email *"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
      />
      <input
        type="text"
        name="website"
        placeholder="Website (e.g. example.com)"
        value={formData.website}
        onChange={handleChange}
      />

      {/* Address fields (nested) */}
      <input
        name="address.street"
        placeholder="Street"
        value={formData.address.street}
        onChange={handleChange}
      />
      <input
        name="address.suite"
        placeholder="Suite / Apt"
        value={formData.address.suite}
        onChange={handleChange}
      />
      <input
        name="address.city"
        placeholder="City"
        value={formData.address.city}
        onChange={handleChange}
      />
      <input
        name="address.zipcode"
        placeholder="Zipcode"
        value={formData.address.zipcode}
        onChange={handleChange}
      />

      {/* Company */}
      <input
        name="company.name"
        placeholder="Company name"
        value={formData.company.name}
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit">{editingUser ? "Update User" : "Add User"}</button>
        {editingUser && (
          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default UserForm;
