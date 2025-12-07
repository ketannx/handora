"use client";
import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";

function SlowText() {
  const row1 = useRef(null);
  const row2 = useRef(null);
  const row3 = useRef(null);
  const row4 = useRef(null);
  const lettersRef = useRef([]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smooth: true,
      smoothTouch: true,
    });

    function raf(time) {
      lenis.raf(time);
      const scroll = lenis.scroll;

      // ✅ ALL ROWS — very soft & equal smooth
      gsap.to(row1.current, { y: -scroll * 0.03, ease: "none", duration: 0.3 });
      gsap.to(row2.current, { y: -scroll * 0.09, ease: "none", duration: 0.3 });
      gsap.to(row3.current, { y: -scroll * 0.09, ease: "none", duration: 0.3 });
      gsap.to(row4.current, { y: -scroll * 0.13, ease: "none", duration: 0.3 });

      // ✅ BY LETTER — controlled, no flying up
      lettersRef.current.forEach((el, i) => {
        gsap.to(el, {
          y: -scroll * (0.02 + i * 0.004),  // ✅ reduced power
          ease: "power1.out",
          duration: 0.25,
        });
      });

      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen cursor-default w-full flex justify-center gap-32 px-20">
      <div className="w-2/10"></div>

      <div className="flex flex-col w-8/10">

        {/* ROW 01 */}
        <div ref={row1} className="flex items-center gap-8" style={{ marginTop: "5vw" }}>
          <p className="bg-black text-white text-[2vw] font-semibold rounded-full"
            style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem", paddingTop: "6px", paddingBottom: "6px" }}>
            01
          </p>
          <p className="uppercase text-[5vw] font-semibold tracking-tight leading-none">
            We DO COdE
          </p>
        </div>

        {/* ROW 02 */}
        <div ref={row2} className="flex items-center gap-8" style={{ marginTop: "15vw" }}>
          <p className="bg-black text-white text-[2vw] font-semibold rounded-full"
            style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem", paddingTop: "6px", paddingBottom: "6px" }}>
            02
          </p>
          <p className="uppercase text-[5vw] font-semibold tracking-tight leading-none">
            We Invocate Products!
          </p>
        </div>

        {/* ROW 03 — FIXED BY LETTER */}
        <div ref={row3} className="flex items-center gap-8" style={{ marginTop: "15vw" }}>
          <p className="bg-black text-white text-[2vw] font-semibold rounded-full"
            style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem", paddingTop: "6px", paddingBottom: "6px" }}>
            03
          </p>

          <p className="uppercase text-[5vw] font-semibold tracking-tight leading-none flex">
            {"best exprience".split("").map((char, i) => (
              <span
                key={i}
                ref={(el) => (lettersRef.current[i] = el)}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
        </div>

        {/* ROW 04 */}
        <div ref={row4} className="flex items-center gap-8" style={{ marginTop: "15vw" }}>
          <p className="bg-black text-white text-[2vw] font-semibold rounded-full"
            style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem", paddingTop: "6px", paddingBottom: "6px" }}>
            04
          </p>
          <p className="uppercase text-[5vw] font-semibold tracking-tight leading-none">
            SOOOOO SMOOOOTH!
          </p>
        </div>

      </div>
    </div>
  );
}

export default SlowText;
