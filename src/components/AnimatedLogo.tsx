const AnimatedLogo = () => {
  return (
    <div className="text-center mb-8">
      <h1
        className="font-bold uppercase tracking-widest animate-brand-en-glow-move"
        style={{
          fontSize: "3.5rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          background:
            "linear-gradient(90deg, #8066c8 0%, #000 50%, #c7b7fb 100%)",
          backgroundSize: "250% 250%",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        NEOMART
      </h1>
    </div>
  );
};

export default AnimatedLogo;
