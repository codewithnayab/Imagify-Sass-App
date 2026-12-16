import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({
    text,
    className = "",
    as: Tag = "h2",
    delay = 0,
    stagger = 0.045,
    scrollTrigger = true,
    highlightWord = "",
    highlightClass = "bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent animate-gradient-text",
}) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !containerRef.current) return;

        const ctx = gsap.context(() => {
            const words = containerRef.current.querySelectorAll(".split-word");
            const animConfig = {
                yPercent: 0,
                opacity: 1,
                duration: 0.75,
                stagger,
                delay,
                ease: "power3.out",
            };

            if (scrollTrigger) {
                animConfig.scrollTrigger = {
                    trigger: containerRef.current,
                    start: "top 86%",
                    once: true,
                };
            }

            gsap.fromTo(words, { yPercent: 110, opacity: 0 }, animConfig);
        }, containerRef);

        return () => ctx.revert();
    }, [delay, stagger, scrollTrigger, text]);

    const words = text.split(" ");

    return (
        <Tag ref={containerRef} className={className}>
            {words.map((word, idx) => {
                const cleanWord = word.replace(/[.,!?]/g, "");
                const isHighlighted =
                    highlightWord &&
                    cleanWord.toLowerCase() === highlightWord.toLowerCase();

                return (
                    <span
                        key={idx}
                        className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.26em] last:mr-0"
                    >
                        <span
                            className={`split-word inline-block will-change-transform ${
                                isHighlighted ? highlightClass : ""
                            }`}
                        >
                            {word}
                        </span>
                    </span>
                );
            })}
        </Tag>
    );
};

export default SplitText;
