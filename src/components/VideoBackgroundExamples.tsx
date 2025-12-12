/**
 * EXAMPLE 1: Simple Fullscreen Video Background
 * 
 * Use this pattern in your main page/layout:
 */

import TransparentVideoBackground from "./TransparentVideoBackground";

export const FullscreenVideoExample = () => {
  return (
    <div className="relative min-h-screen w-full">
      {/* Video background behind all content */}
      <TransparentVideoBackground 
        src="/videos/background.webm"
        className="video-bg-fullscreen"
        zIndex={-1}
      />

      {/* Page content on top */}
      <div className="relative z-10">
        <h1>Your Content Here</h1>
        <p>This content appears on top of the video background</p>
      </div>
    </div>
  );
};


/**
 * EXAMPLE 2: Section-Specific Background Video
 * 
 * Use this to add a video background to a specific section:
 */

export const SectionVideoExample = () => {
  return (
    <div className="min-h-screen">
      {/* Hero section with video background */}
      <section className="relative h-screen overflow-hidden">
        <video
          src="/videos/hero-background.webm"
          className="video-bg-section"
          style={{ zIndex: -1 }}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
        />

        {/* Content overlay */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Hero Section</h1>
            <p className="text-xl">With Video Background</p>
          </div>
        </div>
      </section>

      {/* Regular content section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2>Regular Content Section</h2>
          <p>No background video here</p>
        </div>
      </section>
    </div>
  );
};


/**
 * EXAMPLE 3: Multiple Layered Videos with Effects
 * 
 * Stack multiple WEBM files for complex visual effects:
 */

import MultiLayerVideoBackground from "./MultiLayerVideoBackground";

export const LayeredVideoExample = () => {
  const videoLayers = [
    {
      src: "/videos/effects/particles.webm",
      blendMode: "screen" as const,
      opacity: 0.8,
    },
    {
      src: "/videos/effects/glow.webm",
      blendMode: "overlay" as const,
      opacity: 0.6,
    },
  ];

  return (
    <div className="relative min-h-screen w-full">
      {/* Multiple layered video backgrounds */}
      <MultiLayerVideoBackground 
        layers={videoLayers}
        zIndex={-1}
      />

      {/* Page content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="text-center text-white">
          <h1>Multi-Layer Video Effect</h1>
          <p>Particles + Glow effects layered together</p>
        </div>
      </div>
    </div>
  );
};


/**
 * EXAMPLE 4: Integration with Existing Page Layout
 * 
 * How to add video to your existing Index.tsx:
 */

export const IntegratedExample = () => {
  return (
    <div className="min-h-screen bg-white relative" dir="rtl">
      {/* Add this video background */}
      <TransparentVideoBackground 
        src="/videos/background.webm"
        zIndex={-1}
      />

      {/* Your existing header, content, etc. */}
      <header className="relative z-10 pt-16">
        <div className="container mx-auto px-4">
          <h1>NEOMART</h1>
        </div>
      </header>

      <main className="relative z-10 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">عالم التسوق الرقمي</h2>
            <p className="text-gray-600">انضم إلى رحلة استكشاف فضاء التجارة الإلكترونية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-70 backdrop-blur p-6 rounded-2xl">
              <h3 className="text-xl font-bold">الفئة الأولى</h3>
            </div>
            <div className="bg-white bg-opacity-70 backdrop-blur p-6 rounded-2xl">
              <h3 className="text-xl font-bold">الفئة الثانية</h3>
            </div>
            <div className="bg-white bg-opacity-70 backdrop-blur p-6 rounded-2xl">
              <h3 className="text-xl font-bold">الفئة الثالثة</h3>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-8 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <p>© 2025 NEOMART. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
};


/**
 * EXAMPLE 5: Custom Styling with Inline Styles
 * 
 * Override default styles with custom props:
 */

export const CustomStyledExample = () => {
  return (
    <div className="relative min-h-screen">
      <TransparentVideoBackground 
        src="/videos/custom-background.webm"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          opacity: 0.7,
        }}
        zIndex={0}
      />

      <div className="relative z-10">
        <h1>Content with Custom Styled Video</h1>
      </div>
    </div>
  );
};


/**
 * EXAMPLE 6: Responsive Video Background with Mobile Support
 * 
 * Switch between desktop and mobile videos:
 */

import { useState, useEffect } from "react";

export const ResponsiveVideoExample = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const videoSrc = isMobile 
    ? "/videos/background-mobile.webm" 
    : "/videos/background.webm";

  return (
    <div className="relative min-h-screen">
      <TransparentVideoBackground 
        src={videoSrc}
        key={videoSrc}
        zIndex={-1}
      />

      <div className="relative z-10">
        <h1>Responsive Video Background</h1>
      </div>
    </div>
  );
};
