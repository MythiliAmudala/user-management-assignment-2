import { useState } from "react";
import { FaEnvelope, FaPhone, FaGlobe, FaHeart, FaTrash, FaUser, FaEdit, FaMapMarkerAlt } from "react-icons/fa";
import "./index.css";

function UserCard({ user, onEdit, onDelete }) {
  const [isFav, setIsFav] = useState(false);

  const username =
    user.username ||
    (user.email ? user.email.split("@")[0] : (user.name || "").toLowerCase().replace(/\s+/g, ""));
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(
    username
  )}.svg?options[mood][]=happy`;

  const addressParts = [
    user.address?.street,
    user.address?.suite,
    user.address?.city,
    user.address?.zipcode,
  ].filter(Boolean);
  const addressText = addressParts.join(", ");

  return (
    <div className="user-card">
      <div className="card-header">
        <div className="user-avatar">
          {user.name ? (
            <img src={avatarUrl} alt={`${username}-avatar`} className="avatar-img" />
          ) : (
            <FaUser className="default-avatar" />
          )}
        </div>
        
        <div className="user-titles">
          <h3 className="user-name">{user.name}</h3>
          {user.company?.name && (
            <p className="user-company">{user.company.name}</p>
          )}
        </div>
      </div>

      <div className="user-main">
        <div className="info-item">
          <span className="info-icon"><FaEnvelope /></span>
          <span className="info-text">{user.email}</span>
        </div>

        <div className="info-item">
          <span className="info-icon"><FaPhone /></span>
          <span className="info-text">{user.phone}</span>
        </div>

        {user.website && (
          <div className="info-item">
            <span className="info-icon"><FaGlobe /></span>
            <a href={`http://${user.website}`} target="_blank" rel="noreferrer" className="info-link">
              {user.website}
            </a>
          </div>
        )}

        {addressText && (
          <div className="info-item">
            <span className="info-icon"><FaMapMarkerAlt /></span>
            <span className="info-text">{addressText}</span>
          </div>
        )}
      </div>

      <div className="user-actions">
        <button className="action-btn edit-btn" onClick={onEdit}>
          <FaEdit />
          <span>Edit</span>
        </button>

        <button
          className={`action-btn fav-btn ${isFav ? "active" : ""}`}
          onClick={() => setIsFav((v) => !v)}
          title="Toggle Favorite"
        >
          <FaHeart />
        </button>

        <button className="action-btn delete-btn" onClick={onDelete}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default UserCard;