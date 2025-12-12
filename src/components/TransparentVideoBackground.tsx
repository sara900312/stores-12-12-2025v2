import React, { useEffect, useRef } from "react";
import "./TransparentVideoBackground.css";

interface TransparentVideoBackgroundProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  zIndex?: number;
}

/**
 * TransparentVideoBackground Component
 * 
 * Renders a WEBM video with alpha channel as a background element.
 * Perfect for VP9 codec WEBM files with transparency.
 * 
 * @param src - Path to the WEBM file (e.g., "/videos/background.webm")
 * @param className - Optional CSS class for custom styling
 * @param style - Optional inline styles
 * @param zIndex - Z-index for layering (default: -1)
 */
const TransparentVideoBackground: React.FC<TransparentVideoBackgroundProps> = ({
  src,
  className = "video-bg-fullscreen",
  style,
  zIndex = -1,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure autoplay works across browsers
    video.play().catch((error) => {
      console.warn("Video autoplay failed:", error);
    });
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={`transparent-video-bg ${className}`}
      style={{
        zIndex,
        ...style,
      }}
      autoPlay
      loop
      muted
      playsInline
      disablePictureInPicture
    >
      <source src={src} type="video/webm; codecs=vp9" />
      Your browser does not support the video tag with WebM format.
    </video>
  );
};

export default TransparentVideoBackground;
