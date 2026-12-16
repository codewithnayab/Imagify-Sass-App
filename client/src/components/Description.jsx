import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "../assets/assets";
import SplitText from "./motion/SplitText";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
    "Instant Output",
    "Studio Quality",
    "Any Concept or Style",
];

const Description = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".desc-visual",
                { opacity: 0, x: -36 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".desc-content",
                        start: "top 82%",
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                ".desc-copy",
                { opacity: 0, x: 36 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".desc-content",
                        start: "top 82%",
                        once: true,
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="flex flex-col items-center justify-center my-20 sm:my-28"
        >
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/80 px-3.5 py-1 rounded-full mb-4">
                AI Studio
            </span>

            <SplitText
                as="h2"
                text="Create AI Images"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-center"
            />
            <p className="text-slate-500 text-base sm:text-lg mt-3 mb-14 text-center">
                Turn your imagination into crisp, ready-to-use visuals
            </p>

            <div className="desc-content grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full max-w-5xl">
                <div className="desc-visual lg:col-span-5 relative group">
                    <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/15 via-cyan-400/15 to-indigo-500/15 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-md p-2.5 border border-white shadow-xl shadow-slate-900/10">
                        <img
                            src={assets.IMG4}
                            alt="AI generated studio portrait"
                            className="w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="mt-2.5 px-3 py-2 rounded-xl bg-slate-900/90 text-white text-xs flex items-center justify-between gap-2">
                            <span className="truncate text-slate-200">
                                "Minimalist futuristic robot portrait, studio
                                lighting"
                            </span>
                            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                                AI
                            </span>
                        </div>
                    </div>
                </div>

                <div className="desc-copy lg:col-span-7 text-left">
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug mb-5">
                        Introducing the AI-Powered Text to Image Generator
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-4">
                        Easily bring your ideas to life with our AI image
                        generator. Whether you need stunning visuals or unique
                        editorial imagery, Imagify transforms your text into
                        eye-catching art in just a few clicks. Imagine it,
                        describe it, and watch it come to life instantly.
                    </p>
                    <p className="text-slate-600 leading-relaxed mb-7">
                        Simply type in a text prompt, and our AI engine will
                        generate high-quality images in seconds — from product
                        visuals to character designs, portraits, and concepts
                        that don&apos;t yet exist.
                    </p>

                    <div className="flex flex-wrap gap-2.5">
                        {highlights.map((tag, idx) => (
                            <span
                                key={idx}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 border border-slate-200/90 text-xs sm:text-sm font-medium text-slate-700 shadow-sm"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Description;
