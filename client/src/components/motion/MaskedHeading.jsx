import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MaskedHeading = ({
    text = "Best text to image generator",
    fillScale = 1.3,
    parallax = 34,
    reveal = "scale",
    trigger = "view",
    spotlight = true,
    spotlightRadius = 180,
    outline = true,
    className = "",
}) => {
    const wrapRef = useRef(null);
    const textRef = useRef(null);
    const spotRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !wrapRef.current || !textRef.current) return;

        const ctx = gsap.context(() => {
            const anim = {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.75,
                ease: "power3.out",
            };
            if (trigger === "view") {
                anim.scrollTrigger = {
                    trigger: wrapRef.current,
                    start: "top 92%",
                    once: true,
                };
            }

            gsap.fromTo(
                textRef.current,
                reveal === "scale"
                    ? { opacity: 0, scale: fillScale, y: 8 }
                    : { opacity: 0, y: parallax },
                anim
            );
        }, wrapRef);

        return () => ctx.revert();
    }, [fillScale, parallax, reveal, trigger]);

    const handlePointerMove = (e) => {
        if (!spotlight || !wrapRef.current || !spotRef.current) return;
        const rect = wrapRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spotRef.current.style.opacity = "1";
        spotRef.current.style.background = `radial-gradient(${spotlightRadius}px circle at ${x}px ${y}px, rgba(6, 182, 212, 0.22), rgba(37, 99, 235, 0.08) 50%, transparent 75%)`;
    };

    const handlePointerLeave = () => {
        if (spotRef.current) spotRef.current.style.opacity = "0";
    };

    return (
        <div
            ref={wrapRef}
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-1.5 backdrop-blur-md bg-white/80 shadow-sm ${
                outline
                    ? "border border-blue-200/90 ring-1 ring-cyan-400/20"
                    : ""
            } ${className}`}
        >
            {spotlight && (
                <div
                    ref={spotRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                />
            )}
            <span className="relative z-10 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 animate-pulse" />
            <span
                ref={textRef}
                className="relative z-10 text-xs sm:text-sm font-semibold tracking-wide bg-gradient-to-r from-slate-800 via-blue-700 to-cyan-600 bg-clip-text text-transparent animate-gradient-text"
            >
                {text}
            </span>
        </div>
    );
};

export default MaskedHeading;
