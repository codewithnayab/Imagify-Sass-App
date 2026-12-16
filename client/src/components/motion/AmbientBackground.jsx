import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AmbientBackground = () => {
    const bgRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !bgRef.current) return;

        const ctx = gsap.context(() => {
            gsap.to(".orb-top-left", {
                y: 120,
                x: 40,
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1.2,
                },
            });

            gsap.to(".orb-top-right", {
                y: 160,
                x: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1.5,
                },
            });

            gsap.to(".orb-bottom", {
                y: -90,
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1.2,
                },
            });
        }, bgRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={bgRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-50"
        >
            <div className="orb-top-left absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-teal-200/45 via-sky-200/35 to-transparent blur-3xl will-change-transform" />
            <div className="orb-top-right absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-gradient-to-bl from-blue-200/40 via-indigo-100/30 to-transparent blur-3xl will-change-transform" />
            <div className="orb-bottom absolute bottom-[-160px] left-1/2 h-[460px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-100/50 via-amber-50/40 to-transparent blur-3xl will-change-transform" />
            <div
                className="absolute inset-0 bg-dot-grid opacity-60"
                style={{
                    maskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
                }}
            />
        </div>
    );
};

export default AmbientBackground;
