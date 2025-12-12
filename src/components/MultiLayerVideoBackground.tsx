import React, { useEffect, useRef } from "react";
import "./TransparentVideoBackground.css";

interface VideoLayer {
  src: string;
  className?: string;
  opacity?: number;
  blendMode?: "screen" | "overlay" | "soft-light" | "multiply" | "lighten";
}

interface MultiLayerVideoBackgroundProps {
  layers: VideoLayer[];
  containerClassName?: string;
  zIndex?: number;
}

/**
 * MultiLayerVideoBackground Component
 * 
 * Stacks multiple WEBM videos with alpha channels on top of each other.
 * Each layer can have different opacity and blend modes for creative effects.
 * 
 * Example usage:
 * <MultiLayerVideoBackground
 *   layers={[
 *     { src: "/videos/effects/particles.webm", blendMode: "screen", opacity: 0.8 },
 *     { src: "/videos/effects/glow.webm", blendMode: "overlay", opacity: 0.6 }
 *   ]}
 * />
 */
const MultiLayerVideoBackground: React.FC<MultiLayerVideoBackgroundProps> = ({
  layers,
  containerClassName = "video-bg-container",
  zIndex = -1,
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      video.play().catch((error) => {
        console.warn("Video autoplay failed:", error);
      });
    });
  }, [layers]);

  return (
    <div
      className={containerClassName}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex,
        overflow: "hidden",
      }}
    >
      {layers.map((layer, index) => (
        <video
          key={`video-layer-${index}`}
          ref={(el) => {
            videoRefs.current[index] = el;
          }}
          className="video-bg-layer"
          style={{
            opacity: layer.opacity ?? 1,
            mixBlendMode: layer.blendMode ?? "normal",
            animation: "fadeInVideo 1s ease-in-out",
          }}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
        >
          <source src={layer.src} type="video/webm; codecs=vp9" />
          Your browser does not support the video tag with WebM format.
        </video>
      ))}
    </div>
  );
};

export default MultiLayerVideoBackground;
