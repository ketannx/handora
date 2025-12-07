import React, { useRef, useState, useEffect } from "react";

function Playfull() {
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const containerRef = useRef(null);
  const [stats] = useState([
    { id: 1, name: "Happy Customers", value: "5000+", color: "#FF6B6B", icon: "😊" },
    { id: 2, name: "Products Made", value: "10K+", color: "#4ECDC4", icon: "🛠️" },
    { id: 3, name: "Cities Served", value: "50+", color: "#FFD166", icon: "📍" },
    { id: 4, name: "Years Experience", value: "5+", color: "#06D6A0", icon: "📅" },
    { id: 5, name: "Artisans", value: "100+", color: "#118AB2", icon: "👨‍🎨" },
    { id: 6, name: "Materials Used", value: "25+", color: "#EF476F", icon: "🧵" },
    { id: 7, name: "Quality Rating", value: "4.9★", color: "#073B4C", icon: "⭐" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const container = containerRef.current;
      if (!container) return;

      // Random mouse movement simulation for eye movement
      const rect = container.getBoundingClientRect();
      const mouseX = Math.random() * rect.width;
      const mouseY = Math.random() * rect.height;

      simulateMouseMove(mouseX, mouseY);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const simulateMouseMove = (mouseX, mouseY) => {
    const container = containerRef.current;
    const leftEye = leftEyeRef.current;
    const rightEye = rightEyeRef.current;

    if (!container || !leftEye || !rightEye) return;

    const eyes = [leftEye, rightEye];

    eyes.forEach((eye) => {
      const eyeRect = eye.getBoundingClientRect();
      const eyeX = eyeRect.left + eyeRect.width / 2 - container.getBoundingClientRect().left;
      const eyeY = eyeRect.top + eyeRect.height / 2 - container.getBoundingClientRect().top;

      const deltaX = mouseX - eyeX;
      const deltaY = mouseY - eyeY;
      const angle = Math.atan2(deltaY, deltaX);

      const maxMove = 15;
      const x = Math.cos(angle) * maxMove;
      const y = Math.sin(angle) * maxMove;

      const pupil = eye.querySelector('.pupil');
      if (pupil) {
        pupil.style.transform = `translate(${x}px, ${y}px)`;
      }
    });
  };

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    const leftEye = leftEyeRef.current;
    const rightEye = rightEyeRef.current;

    if (!container || !leftEye || !rightEye) return;

    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const eyes = [leftEye, rightEye];

    eyes.forEach((eye) => {
      const eyeRect = eye.getBoundingClientRect();
      const eyeX = eyeRect.left + eyeRect.width / 2 - rect.left;
      const eyeY = eyeRect.top + eyeRect.height / 2 - rect.top;

      const deltaX = mouseX - eyeX;
      const deltaY = mouseY - eyeY;
      const angle = Math.atan2(deltaY, deltaX);

      const maxMove = 15;
      const x = Math.cos(angle) * maxMove;
      const y = Math.sin(angle) * maxMove;

      const pupil = eye.querySelector('.pupil');
      if (pupil) {
        pupil.style.transform = `translate(${x}px, ${y}px)`;
      }
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
        minHeight: "100vh",
        color: "#fff",
        padding: "80px 40px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Dashboard-like background grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
        pointerEvents: "none"
      }}></div>

      {/* Main content */}
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        position: "relative",
        zIndex: 10
      }}>

        {/* Top bar with date and format */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "60px",
          fontSize: "14px",
          color: "#888",
          fontFamily: "'JetBrains Mono', monospace"
        }}>
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <span style={{ color: "#fff", fontWeight: "600" }}>Handora Studio</span>
            <span style={{ color: "#4ECDC4" }}>●</span>
            <span>Since 2019</span>
          </div>
          <div className="left-stats" style={{ display: "flex", gap: "15px" }}>
            <span>Privacy</span>
            <span>Handmade</span>
            <span>Quality</span>
            <span>Eco-Friendly</span>
          </div>
        </div>

        {/* Stats list - Left side */}
        <div className="left-stats" style={{
          position: "absolute",
          left: "40px",
          top: "150px",
          width: "300px"
        }}>
          <div style={{
            fontSize: "12px",
            color: "#666",
            marginBottom: "20px",
            letterSpacing: "2px",
            textTransform: "uppercase"
          }}>
            Handora Stats
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {stats.map((stat) => (
              <div
                key={stat.id}
                style={{
                  padding: "12px 20px",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "8px",
                  borderLeft: `4px solid ${stat.color}`,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.transform = "translateX(5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ color: "#fff", fontSize: "14px", fontWeight: "500" }}>{stat.name}</span>
                  <span style={{ color: "#888", fontSize: "11px" }}>{stat.icon}</span>
                </div>
                <div style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: stat.color
                }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Center content with eyes */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
          position: "relative"
        }}>
          {/* Heading */}
          <h1 style={{
            fontSize: "clamp(2rem, 6.5vw, 4rem)",
            fontWeight: "900",
            textAlign: "center",
            marginBottom: "40px",
            letterSpacing: "-1px",
            background: "linear-gradient(135deg, #fff 0%, #aaa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: "1.2"
          }}>
            CRAFTING ELEGANCE, <br />
            <span style={{ fontSize: "clamp(2rem, 7vw, 4rem)" }}>ONE HAND AT A TIME</span>
          </h1>

          {/* Eyes Container */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "80px",
            marginBottom: "60px",
            position: "relative"
          }}>
            {[leftEyeRef, rightEyeRef].map((ref, i) => (
              <div
                key={i}
                ref={ref}
                style={{
                  width: "clamp(140px, 18vw, 220px)",
                  height: "clamp(140px, 18vw, 220px)",
                  background: "#000",
                  borderRadius: "50%",
                  position: "relative",
                  border: "8px solid #333",
                  boxShadow: `
                    0 0 0 2px #222,
                    0 20px 60px rgba(0,0,0,0.8),
                    inset 0 0 40px rgba(255,255,255,0.1)
                  `,
                  overflow: "hidden"
                }}
              >
                {/* Pupil (white) with inner shadow */}
                <div
                  className="pupil"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "40%",
                    height: "40%",
                    background: "#fff",
                    borderRadius: "50%",
                    transform: "translate(-50%, -50%)",
                    transition: "transform 0.1s linear",
                    boxShadow: `
                      inset 0 0 20px rgba(0,0,0,0.5),
                      0 4px 20px rgba(255,255,255,0.2)
                    `
                  }}
                ></div>

                {/* Eye shine effect */}
                <div style={{
                  position: "absolute",
                  top: "20%",
                  left: "25%",
                  width: "15%",
                  height: "15%",
                  background: "rgba(255,255,255,0.4)",
                  borderRadius: "50%",
                  filter: "blur(1px)"
                }}></div>
              </div>
            ))}
          </div>

          {/* Call to Action Buttons */}
          <div style={{
            display: "flex",
            gap: "20px",
            marginTop: "40px"
          }}>
            <button
              style={{
                padding: "16px 40px",
                background: "linear-gradient(135deg, #4ECDC4 0%, #06D6A0 100%)",
                color: "#000",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 4px 20px rgba(78, 205, 196, 0.3)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(78, 205, 196, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(78, 205, 196, 0.3)";
              }}
            >
              <span>🛍️</span>
              <span>Handmade</span>
            </button>

            <button
              style={{
                padding: "16px 40px",
                background: "transparent",
                color: "#fff",
                border: "2px solid #444",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span>👨‍🎨</span>
              <span>Product</span>
            </button>
          </div>
        </div>

        {/* Right side - Craftsmanship Details */}
        <div className="right-craft" style={{
          position: "absolute",
          right: "40px",
          top: "150px",
          width: "300px"
        }}>
          <div style={{
            fontSize: "12px",
            color: "#666",
            marginBottom: "20px",
            letterSpacing: "2px",
            textTransform: "uppercase"
          }}>
            Craftsmanship
          </div>
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}>
            <div style={{
              padding: "20px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.1)"
            }}>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "10px" }}>Materials</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#FFD166",
                  animation: "pulse 2s infinite"
                }}></div>
                <span style={{ color: "#fff", fontSize: "14px" }}>Premium Quality</span>
              </div>
              <div style={{
                color: "#888",
                fontSize: "13px",
                marginTop: "10px",
                lineHeight: "1.4"
              }}>
                Sustainably sourced wood, leather, fabric & metals
              </div>
            </div>

            <div style={{
              padding: "20px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.1)"
            }}>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "10px" }}>Production Time</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#06D6A0",
                  animation: "pulse 2s infinite"
                }}></div>
                <span style={{ color: "#fff", fontSize: "14px" }}>5-10 Days</span>
              </div>
              <div style={{
                color: "#888",
                fontSize: "13px",
                marginTop: "10px",
                lineHeight: "1.4"
              }}>
                Each piece receives individual attention & care
              </div>
            </div>

            <div style={{
              padding: "20px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.1)"
            }}>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "10px" }}>Warranty</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#118AB2"
                }}></div>
                <span style={{ color: "#fff", fontSize: "14px" }}>2 Years</span>
              </div>
              <div style={{
                color: "#888",
                fontSize: "13px",
                marginTop: "10px",
                lineHeight: "1.4"
              }}>
                Quality guarantee on all handmade products
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: "absolute",
        bottom: "40px",
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: "12px",
        color: "#666",
        textAlign: "center",
        width: "100%"
      }}>
        <div>Handora • Crafting Excellence Since 2019 • Made with ❤️ by Indian Artisans</div>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
         
  @media (max-width: 900px) {
    .left-stats {
      display: none !important;
    }
    .right-craft {
      display: none !important;
    }
  }

      `}</style>
    </div>
  );
}

export default Playfull;
