import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();
  const [isHoveringExplore, setIsHoveringExplore] = useState(false);
  const [isHoveringTeam, setIsHoveringTeam] = useState(false);

  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 40px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Subtle background pattern */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "400px",
          opacity: "0.02",
          userSelect: "none",
          pointerEvents: "none"
        }}
      >
        ✨
      </div>

      {/* Main content container */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          position: "relative",
          zIndex: "10"
        }}
      >
        {/* Heading section */}
        <div
          style={{
            marginBottom: "60px",
            textAlign: "left"
          }}
        >
          <h1
            style={{
              fontSize: "clamp(3rem, 8vw, 5rem)",
              fontWeight: "900",
              color: "#000",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}
          >
            <span>Handora</span>
            <span style={{ fontSize: "2rem", opacity: "0.8" }}>✨</span>
          </h1>
          
          <div
            style={{
              height: "4px",
              width: "120px",
              background: "linear-gradient(90deg, #000 0%, #666 100%)",
              marginBottom: "40px"
            }}
          ></div>
        </div>

        {/* Text content */}
        <div
          style={{
            marginBottom: "50px",
            maxWidth: "800px"
          }}
        >
          <p
            style={{
              fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
              lineHeight: "1.7",
              color: "#111",
              marginBottom: "25px",
              fontWeight: "500"
            }}
          >
            Welcome to <span style={{ fontWeight: "700", color: "#000" }}>Handora</span>, 
            your ultimate destination for{" "}
            <span style={{ fontWeight: "700", color: "#222", position: "relative" }}>
              handcrafted, unique, and creative products
              <span style={{
                position: "absolute",
                bottom: "-2px",
                left: "0",
                width: "100%",
                height: "2px",
                background: "linear-gradient(90deg, transparent 0%, #666 50%, transparent 100%)"
              }}></span>
            </span>
            . Each product is carefully crafted to bring authenticity, elegance, and charm to your life.
          </p>

          <p
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
              lineHeight: "1.7",
              color: "#333",
              fontWeight: "400"
            }}
          >
            At <span style={{ fontWeight: "600", fontStyle: "italic" }}>Handora</span>, we believe in the magic of{" "}
            <span style={{ fontStyle: "italic", fontWeight: "500", position: "relative", cursor: "pointer" }}
                  title="Every piece tells a story"
                  onMouseEnter={(e) => e.currentTarget.style.color = "#000"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "#333"}>
              handcrafted creations
            </span>
            . From décor to lifestyle essentials, every piece tells a story of craftsmanship, creativity, and love. 
            Explore our collection and bring a touch of sophistication to your everyday moments.
          </p>
        </div>

        {/* Buttons section */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "20px",
            flexWrap: "wrap",
            alignItems: "center"
          }}
        >
          <button
            onClick={scrollToProducts}
            onMouseEnter={() => setIsHoveringExplore(true)}
            onMouseLeave={() => setIsHoveringExplore(false)}
            style={{
              background: "#000",
              color: "#fff",
              border: "2px solid #000",
              borderRadius: "12px",
              padding: "16px 32px",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transform: isHoveringExplore ? "translateY(-2px)" : "translateY(0)",
              boxShadow: isHoveringExplore ? "0 8px 25px rgba(0,0,0,0.15)" : "0 4px 12px rgba(0,0,0,0.1)"
            }}
          >
            <span>Explore Products</span>
            <span style={{ 
              transform: isHoveringExplore ? "translateX(5px)" : "translateX(0)",
              transition: "transform 0.3s ease",
              display: "inline-block"
            }}>
              {isHoveringExplore ? "🚀" : "👉"}
            </span>
          </button>
        </div>

        {/* Stats/Features */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            marginTop: "80px",
            paddingTop: "40px",
            borderTop: "1px solid #eee"
          }}
        >
          {[
            { icon: "🛠️", label: "Handcrafted", desc: "100% handmade" },
            { icon: "✨", label: "Unique", desc: "One-of-a-kind pieces" },
            { icon: "❤️", label: "Quality", desc: "Premium materials" },
            { icon: "🚚", label: "Delivery", desc: "Worldwide shipping" }
          ].map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                minWidth: "200px"
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  background: "#f8f9fa",
                  borderRadius: "12px",
                  width: "60px",
                  height: "60px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontWeight: "600", fontSize: "1.1rem", marginBottom: "4px" }}>
                  {item.label}
                </div>
                <div style={{ color: "#666", fontSize: "0.9rem" }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Simple CSS animation for bounce */}
      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
          40% {transform: translateY(-10px);}
          60% {transform: translateY(-5px);}
        }
      `}</style>
    </div>
  );
}

export default About;