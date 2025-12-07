import React, { useRef, useEffect } from 'react'
import { Link } from "react-router-dom"
import Center from './components/Center'
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from '@studio-freight/lenis'
import SlowText from './components/SlowText'
import End from './components/End'
import { useMediaQuery, useTheme } from '@mui/material'


gsap.registerPlugin(ScrollTrigger)

function About() {
    const marqueeRef = useRef(null)
    const rotatingRef = useRef(null)
    const navLinksRef = useRef([])

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    useEffect(() => {
        if (isMobile) return // Skip animations on mobile

        /* ================================
            ✅ LENIS SMOOTH SCROLL
        ================================= */
        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => t,
            smooth: true,
            direction: 'vertical',
            mouseMultiplier: 1,
            smoothTouch: true
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)

        // Update GSAP ScrollTrigger on scroll
        lenis.on('scroll', ScrollTrigger.update)

        /* ================================
            ✅ ROTATING CIRCLE (GSAP SMOOTH)
        ================================= */
        gsap.to(rotatingRef.current, {
            rotate: 360,
            duration: 10,
            repeat: -1,
            ease: "linear"
        })

        /* ================================
            ✅ TEXT UP SCROLL ANIMATION
        ================================= */
        gsap.utils.toArray(".text-up").forEach((el) => {
            gsap.fromTo(
                el,
                { y: 360, opacity: 0 },
                {
                    y: -3,
                    opacity: 1,
                    duration: 1.2,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            )
        })

        gsap.fromTo(
            ".text-slow-up",
            { y: 80, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".text-slow-up",
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                stagger: 0.1
            }
        )

        gsap.utils.toArray(".text-up-links").forEach((el) => {
            gsap.fromTo(
                el,
                { y: 250, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            )
        })

        /* ================================
            ✅ NAVBAR LINK HOVER BORDER
        ================================= */
        navLinksRef.current.forEach((link) => {
            const border = link.querySelector(".hover-border")
            link.addEventListener("mouseenter", () => {
                gsap.to(border, { width: "100%", duration: 0.3, ease: "power3.out" })
            })
            link.addEventListener("mouseleave", () => {
                gsap.to(border, { width: "0%", duration: 0.3, ease: "power3.in" })
            })
        })

        return () => {
            lenis.destroy()
        }
    }, [])

    return (
        <div className="relative min-h-screen overflow-hidden selection:bg-black selection:text-white">
            {isMobile ? (
                <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
                    <h1 className="text-3xl font-bold mb-4">Animations are not available on small screens.</h1>
                    <p className="text-lg">Please view this page on a larger screen for the full experience.</p>
                </div>
            ) : (
                <>
                    {/* ✅ NAVBAR */}
                    <div className="navbar flex items-center shadow-lg justify-between px-16 py-4">
                        <div className="logo flex items-center gap-2" style={{ paddingLeft: "15rem" }}>
                            <img src="./logo.png" className='h-18' alt="" />
                            <span className='font-semibold text-md'>HANDORA</span>
                        </div>

                        <div className="links flex gap-10" style={{ paddingRight: "20rem" }} >
                            {["Home", "About", "Cart", "Orders"].map((item, i) => (
                                <div
                                    key={i}
                                    ref={(el) => navLinksRef.current[i] = el}
                                    className="relative cursor-pointer"
                                >
                                    <Link to={item === "Home" ? "/" : `/${item.toLowerCase()}`}>
                                        <span className="text-up-links">{item}</span>
                                    </Link>
                                    <span className="hover-border absolute left-0 -bottom-1 h-[2px] w-0 bg-black"></span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ✅ HERO SECTION */}
                    <div className="Main flex w-full justify-center text-up" style={{ padding: "20px", marginTop: "10px" }}>
                        <div className="left w-1/2 flex flex-col item-end">
                            <div
                                className="text-big text-[2vw] cursor-default w-3/8 font-regular tracking-tight capitalise mix-blend-difference text-slow-up"
                                style={{ marginLeft: "25vw", marginBottom: "2.5rem" }}
                            >
                                At Scodes, we build digital assets and immersive experiences for purposeful brands.
                            </div>

                            <div
                                className="text-small cursor-default mix-blend-difference text-slow-up"
                                style={{ marginLeft: "25vw", marginBottom: "2rem" }}
                            >We're a development studio focused on code, design, and technology — constantly rethinking what modern web builds can do for real-world problems. We craft high-impact digital products, apps, and experiences that solve big user challenges and push ideas into reality.
                            </div>

                            <span
                                className='text-lg cursor-default font-medium text-black/60 mix-blend-difference text-slow-up'
                                style={{ marginLeft: "25vw", marginTop: "10px" }}
                            >
                                Scroll
                            </span>
                        </div>

                        {/* ✅ ROTATING CIRCLE */}
                        <div className="right w-1/2 cursor-default flex items-center justify-center relative">
                            <div ref={rotatingRef}>
                                <svg width="270" height="270" viewBox="0 0 420 420">
                                    <defs>
                                        <path
                                            id="circlePath"
                                            d="M 210,210
                                  m -160,0
                                  a 160,160 0 1,1 320,0
                                  a 160,160 0 1,1 -320,0"
                                        />
                                    </defs>

                                    <text fontSize="20" fill="black" letterSpacing="4">
                                        <textPath href="#circlePath">
                                            HANDORA — WE PROVIDE — WE CREATE — WE DESIGN — WEB PRODUCTION —
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <Center />

                    {/* ✅ ABOUT SECTION */}
                    <div className="about flex text-up cursor-default">
                        <div className="left w-1/2 flex items-center">
                            <span
                                className='text-2xl mix-blend-difference text-up'
                                style={{ marginLeft: '20rem', padding: "6rem" }}
                            >
                                01 - About Us
                            </span>
                        </div>

                        <div className="right w-1/2 flex">
                            <div className="line w-[3px] h-2/3 bg-black text-up" style={{ marginTop: "5.5rem" }} ></div>
                            <div>'
                                <p
                                    className='font-medium text-[1vw] mix-blend-difference text-up'
                                    style={{ marginRight: '20rem', padding: "6rem" }}
                                >
                                    At SCODES, led by Ketan, Amit, Shourya, Manish, and Himanshu,
                                    we craft powerful digital solutions that turn creative ideas
                                    into impactful advertising experiences.
                                </p>

                                <p
                                    className='font-medium text-[1vw] mix-blend-difference text-up'
                                    style={{ marginRight: '20rem', padding: "6rem" }}
                                >
                                    We are a passionate team of 11th-grade developers specializing
                                    in the MERN stack, building modern, scalable, and high-performance
                                    web solutions.
                                </p>
                            </div>
                        </div>
                    </div>

                    <SlowText />

                    <End />
                </>
            )}
        </div>
    )
}

export default About
