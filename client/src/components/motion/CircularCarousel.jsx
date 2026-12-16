import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CircularCarousel = ({
    items = [],
    preset = "cylinder",
    intro = "rise",
    cardWidth = 220,
    aspectRatio = 1,
    speed = 14,
    captions = true,
    onItemClick,
}) => {
    const wrapRef = useRef(null);
    const ringRef = useRef(null);
    const tweenRef = useRef(null);
    const [responsiveWidth, setResponsiveWidth] = useState(cardWidth);

    useEffect(() => {
        const updateSize = () => {
            const w = window.innerWidth;
            if (w < 480) setResponsiveWidth(Math.min(cardWidth, 140));
            else if (w < 768) setResponsiveWidth(Math.min(cardWidth, 175));
            else setResponsiveWidth(cardWidth);
        };
        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, [cardWidth]);

    const count = Math.max(1, items.length);
    const angleStep = 360 / count;
    const radius = Math.round(
        (responsiveWidth / 2 / Math.tan(Math.PI / count)) * 1.18
    );
    const cardHeight = Math.round(responsiveWidth / aspectRatio);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (!ringRef.current || !wrapRef.current) return;

        const ctx = gsap.context(() => {
            if (!reducedMotion && intro === "rise") {
                gsap.fromTo(
                    wrapRef.current,
                    { opacity: 0, y: 40, scale: 0.96 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.85,
                        delay: 0.3,
                        ease: "power3.out",
                    }
                );
            }

            if (!reducedMotion) {
                tweenRef.current = gsap.to(ringRef.current, {
                    rotateY: -360,
                    duration: Math.max(6, 26 - speed),
                    repeat: -1,
                    ease: "none",
                });
            }
        }, wrapRef);

        return () => ctx.revert();
    }, [intro, speed, count, responsiveWidth]);

    const handleMouseEnter = () => {
        if (tweenRef.current) {
            gsap.to(tweenRef.current, { timeScale: 0.15, duration: 0.4 });
        }
    };

    const handleMouseLeave = () => {
        if (tweenRef.current) {
            gsap.to(tweenRef.current, { timeScale: 1, duration: 0.4 });
        }
    };

    return (
        <div
            ref={wrapRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative w-full flex flex-col items-center justify-center overflow-hidden py-8"
            style={{
                height: `${cardHeight + 130}px`,
                perspective: preset === "cylinder" ? "1150px" : "900px",
            }}
        >
            <div
                ref={ringRef}
                className="relative"
                style={{
                    width: `${responsiveWidth}px`,
                    height: `${cardHeight}px`,
                    transformStyle: "preserve-3d",
                }}
            >
                {items.map((item, idx) => {
                    const rotateY = idx * angleStep;
                    return (
                        <div
                            key={idx}
                            onClick={() => onItemClick && onItemClick(item, idx)}
                            data-cursor="pointer"
                            className="group absolute inset-0 rounded-2xl overflow-hidden bg-white/85 p-1.5 border border-white/90 shadow-xl shadow-blue-950/10 cursor-pointer transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
                            style={{
                                transform: `rotateY(${rotateY}deg) translateZ(${radius}px)`,
                                backfaceVisibility: "hidden",
                            }}
                        >
                            <div className="relative w-full h-full overflow-hidden rounded-xl">
                                <img
                                    src={item.src}
                                    alt={item.alt || item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                {captions && (item.title || item.subtitle) && (
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-3 text-left">
                                        {item.title && (
                                            <p className="text-xs sm:text-sm font-semibold text-white truncate">
                                                {item.title}
                                            </p>
                                        )}
                                        {item.subtitle && (
                                            <p className="text-[11px] font-medium text-cyan-300 truncate">
                                                {item.subtitle}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CircularCarousel;
