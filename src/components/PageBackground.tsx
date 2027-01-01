import { useState } from "react";
import backgroundImage from "@/assets/background.webp";

interface PageBackgroundProps {
  frosted?: boolean;
}

// Fixed full-screen landscape video. Clear on the landing page, frosted behind inner pages.
const PageBackground = ({ frosted = false }: PageBackgroundProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const mediaClasses = frosted ? "blur-lg scale-110" : "";

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <img
        src={backgroundImage}
        alt=""
        onLoad={() => setImageLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1500 ${mediaClasses} ${
          imageLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
      <video
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1500 ${mediaClasses} ${
          videoLoaded ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        poster={backgroundImage}
        onCanPlayThrough={() => setVideoLoaded(true)}
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>
      {frosted ? (
        <div className="absolute inset-0 bg-background/55"></div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-overlay/70 via-overlay/50 to-overlay/70"></div>
      )}
    </div>
  );
};

export default PageBackground;
