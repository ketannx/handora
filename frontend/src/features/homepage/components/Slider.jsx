import React from "react";

const items = [
  {
    title: "Wooders",
    icon: "https://cdn-icons-png.flaticon.com/512/1829/1829552.png",
    desc: "Premium handmade wooden crafts, decor pieces and custom woodwork made with precision.",
  },
  {
    title: "Handstick",
    icon: "https://cdn-icons-png.flaticon.com/512/1829/1829524.png",
    desc: "Handcrafted sticks, art rods, fashion sticks & natural fiber creative collections.",
  },
  {
    title: "Fabricerssss",
    icon: "https://cdn-icons-png.flaticon.com/512/9515/9515424.png",
    desc: "Custom handmade fabric items, stitched art, bags, covers & premium embroidery.",
  },
  {
    title: "CoverCompilerssss",
    icon: "https://cdn-icons-png.flaticon.com/512/1829/1829403.png",
    desc: "Experts in handmade covers, pouches, wraps & designer protective crafts.",
  },
  {
    title: "Coverr",
    icon: "https://cdn-icons-png.flaticon.com/512/1829/1829363.png",
    desc: "Minimal handcrafted covers for phones, books, laptops and diaries.",
  },
  {
    title: "Electrooo",
    icon: "https://cdn-icons-png.flaticon.com/512/482/482136.png",
    desc: "Unique handmade creative items crafted with premium quality and detailing.",
  },
];

export default function BrandsSection() {
  return (
    <div
      className="w-full"
      style={{
        background: "#fcfaf7",
        color: "#000",
        margin: "0", // Reset margin for main container
        padding: "80px 48px",
      }}
    >
      {/* Heading */}
      <h2
        className="flex items-center font-semibold"
        style={{
          fontSize: "1.875rem", // text-3xl
          gap: "0.75rem",
          marginBottom: "4rem",
          marginTop: 0,
          padding: 0,
        }}
      >
        <span style={{ color: "#ef4444", fontSize: "2.25rem", marginRight: "0.75rem" }}>•</span>
        OUR ARTISTS & BRANDS
      </h2>

      {/* Grid layout */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
          gap: "4rem",
        }}
      >
        {/* Media queries for responsive columns */}
        <style>
          {`
            @media (min-width: 768px) {
              .brands-grid {
                grid-template-columns: repeat(3, minmax(0, 1fr));
              }
            }
            @media (min-width: 1024px) {
              .brands-grid {
                grid-template-columns: repeat(4, minmax(0, 1fr));
              }
            }
          `}
        </style>
        <div className="brands-grid grid" style={{ gap: "4rem" }}>
          {items.map((item, index) => (
            <div
              key={index}
              className="relative"
              style={{
                borderLeft: "1px solid rgba(0,0,0,0.15)",
                paddingLeft: "1.5rem",
                margin: 0,
              }}
            >
              {/* Icon */}
              <img
                src={item.icon}
                alt={item.title}
                style={{
                  height: "3.5rem",
                  marginBottom: "1.5rem",
                  opacity: 0.8,
                  marginTop: 0,
                }}
              />

              {/* Title */}
              <h3
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  marginBottom: "0.75rem",
                  marginTop: 0,
                  padding: 0,
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.625",
                  opacity: 0.8,
                  margin: 0,
                  padding: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
