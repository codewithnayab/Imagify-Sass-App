import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stepsData } from "../assets/assets";
import SplitText from "./motion/SplitText";
import SpotlightCard from "./motion/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const Steps = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".step-card",
                { opacity: 0, y: 36 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".steps-grid",
                        start: "top 84%",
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
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full mb-4">
                Workflow
            </span>

            <SplitText
                as="h2"
                text="How it works"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-center"
            />

            <p className="text-base sm:text-lg text-slate-500 mt-3 mb-12 text-center max-w-md">
                Transform words into stunning images in three effortless steps
            </p>

            <div className="steps-grid grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-5xl">
                {stepsData.map((item, index) => (
                    <SpotlightCard
                        key={index}
                        className="step-card group rounded-2xl bg-white/75 backdrop-blur-md border border-slate-200/80 p-7 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 group-hover:scale-110 transition-transform duration-300">
                                <img
                                    src={item.icon}
                                    alt=""
                                    className="w-6 h-6"
                                />
                            </div>
                            <span className="text-xs font-bold tracking-wider text-slate-300 group-hover:text-blue-500 transition-colors">
                                0{index + 1}
                            </span>
                        </div>

                        <h3 className="text-xl font-semibold text-slate-900 mb-2">
                            {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-500">
                            {item.description}
                        </p>
                    </SpotlightCard>
                ))}
            </div>
        </section>
    );
};

export default Steps;
