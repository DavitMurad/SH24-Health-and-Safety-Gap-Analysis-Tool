import React from "react";
import "../css/Loader.css"; 

interface LoadingAnimationProps {
  text?: string;
  fullScreen?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ 
  text = 'Loading...', 
  fullScreen = false,
  size = 'medium'
}) => {
  return (
    <div className={`loading-animation-container ${fullScreen ? 'fullscreen' : ''}`}>
      <div className={`loading-spinner ${size}`}></div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default LoadingAnimation;