import React from "react";
import portrait from "../../Assets/personal-intro-avatar.png";

/**
 * Intro-section portrait (glasses and styling are baked into the image).
 */
function PersonalIntroAvatar({ maxHeight = "540px" }) {
  return (
    <div
      className="personal-intro-avatar"
      style={{ "--intro-avatar-max-h": maxHeight }}
    >
      <div className="personal-intro-avatar-stack">
        <img
          src={portrait}
          alt="Hashem Al-Wadeai"
          className="personal-intro-avatar-img"
          draggable={false}
        />
      </div>
    </div>
  );
}

export default PersonalIntroAvatar;
