"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lenis from "@studio-freight/lenis";

function Center() {
  const smallRef = useRef(null);
  const bigRef = useRef(null);
  const lettersRef = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    /* ================================
        ✅ LENIS SMOOTH SCROLL INIT
    ================================= */
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => t,
      smooth: true,
      direction: "vertical",
      mouseMultiplier: 1,
      smoothTouch: true,
    });

    function raf(time) {
      lenis.raf(time);

      // update letters manually based on lenis scroll
      const scroll = lenis.scroll; // current scroll position
      lettersRef.current.forEach((el, i) => {
        if (!el) return;
        const speed = 0.02 + i * 0.02; // subtle difference per letter
        gsap.to(el, {
          y: -scroll * speed,
          ease: "power1.out",
          duration: 0.1,
        });
      });

      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    /* ================================
        ✅ MOUSE FOLLOWER
    ================================= */
    const small = smallRef.current;
    const big = bigRef.current;

    const moveFollower = (e) => {
      if (!small || !big) return;

      gsap.to(small, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.25,
        ease: "power3.out",
      });

      gsap.to(big, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", moveFollower);

    return () => {
      window.removeEventListener("mousemove", moveFollower);
    };
  }, []);

  const handleHoverIn = () => {
    gsap.to(smallRef.current, { scale: 0, duration: 0.1 });
    gsap.to(bigRef.current, { scale: 3, opacity: 1, duration: 0.2 });
  };

  const handleHoverOut = () => {
    gsap.to(smallRef.current, { scale: 1, duration: 0.2 });
    gsap.to(bigRef.current, { scale: 0, opacity: 0, duration: 0.2 });
  };

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col items-center justify-center">

      {/* SMALL CURSOR */}
      <div
        ref={smallRef}
        className="fixed top-0 left-0 h-4 w-4 bg-black rounded-full mix-blend-difference pointer-events-none z-[9999]"
        style={{ transform: "translate(-50%, -50%)" }}
      />

      {/* BIG CURSOR */}
      <div
        ref={bigRef}
        className="fixed top-0 left-0 h-16 w-16 bg-black rounded-full opacity-0 pointer-events-none z-[-1]"
        style={{ transform: "translate(-50%, -50%) scale(0)" }}
      />

      {/* LETTERS WITH LENIS SMOOTH SCROLL */}
      <div
        className="mt-40 cursor-default text-[12vw] tracking-tight mix-blend-difference flex gap-2"
        onMouseEnter={handleHoverIn}
        onMouseLeave={handleHoverOut}
      >
        <span ref={(el) => (lettersRef.current[6] = el)}>M</span>
        <span ref={(el) => (lettersRef.current[7] = el)}>a</span>
        <span ref={(el) => (lettersRef.current[6] = el)}>d</span>
        <span ref={(el) => (lettersRef.current[7] = el)}>e</span>

        <span className="mx-4"></span>

        <span ref={(el) => (lettersRef.current[6] = el)}>B</span>
        <span ref={(el) => (lettersRef.current[7] = el)}>y</span>

        <span className="mx-4"></span>

        <span ref={(el) => (lettersRef.current[6] = el)}>S</span>
        <span ref={(el) => (lettersRef.current[7] = el)}>c</span>
        <span ref={(el) => (lettersRef.current[6] = el)}>o</span>
        <span ref={(el) => (lettersRef.current[7] = el)}>d</span>
        <span ref={(el) => (lettersRef.current[4] = el)}>e</span>
        <span ref={(el) => (lettersRef.current[5] = el)}>s</span>
      </div>
    </div>
  );
}

export default Center;
