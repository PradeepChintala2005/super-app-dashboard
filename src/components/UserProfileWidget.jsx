import React from "react";
import { useStore } from "../store/useStore";
import avatarImg from "../assets/avatar.png";

const UserProfileWidget = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <div className="widget-card widget-profile">
      <div className="profile-widget-content">
        <div className="profile-avatar-container">
          <img src={avatarImg} alt="User Avatar" className="profile-avatar" />
        </div>
        
        <div className="profile-details">
          <p className="profile-text-name">{user.name}</p>
          <p className="profile-text-email">{user.email}</p>
          <h2 className="profile-text-username">{user.username}</h2>
          
          <div className="profile-categories-chips">
            {categories.map((cat) => (
              <span key={cat} className="profile-chip">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileWidget;
