import React from "react";
import portrait from "../../Assets/personal-intro-avatar.png";

/**
 * Intro-section portrait (glasses and styling are baked into the image).
 */
function PersonalIntroAvatar({ maxHeight = "340px" }) {
  return (
    <div className="personal-intro-avatar">
      <div className="personal-intro-avatar-stack">
        <img
          src={portrait}
          alt="Hashem Al-Wadeai"
          className="personal-intro-avatar-img"
          style={{ maxHeight }}
          draggable={false}
        />
      </div>
    </div>
  );
}

export default PersonalIntroAvatar;
