"use client";
import React, { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

function End() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,        // smoothness control (1 = fast, 1.5 = slow)
      easing: (t) => t,     // natural easing
      smooth: true,
      smoothTouch: true,
    });

    // ✅ RAF LOOP (important)
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ✅ Prevent overflow bugs
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "auto";
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="min-h-screen w-full bg-white px-[6vw] py-[6vw]"
      style={{ perspective: "1200px" }}
    >
      <div className="leading-[0.9] select-none">

        <h1
          className="font-semibold uppercase text-black"
          style={{ fontSize: "12vw", letterSpacing: "-0.05em", transform: "rotateX(20deg)" }}
        >
          DAMN
        </h1>

        <h1
          className="font-semibold uppercase text-black"
          style={{ fontSize: "12vw", letterSpacing: "-0.05em" }}
        >
          YOU REALLY
        </h1>

        <h1
          className="font-semibold uppercase text-black"
          style={{ fontSize: "12vw", letterSpacing: "-0.05em" }}
        >
          LIKE TO
        </h1>

        <h1
          className="font-semibold uppercase text-black"
          style={{ fontSize: "12vw", letterSpacing: "-0.05em" }}
        >
          CODE
        </h1>

      </div>
    </div>
  );
}

export default End;
