import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets, testimonialsData } from "../assets/assets";
import SplitText from "./motion/SplitText";
import SpotlightCard from "./motion/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".testimonial-card",
                { opacity: 0, y: 36 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".testimonials-grid",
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
            <span className="text-xs font-semibold uppercase tracking-widest text-teal-600 bg-teal-50 border border-teal-200/80 px-3.5 py-1 rounded-full mb-4">
                Community
            </span>

            <SplitText
                as="h2"
                text="Customer Testimonials"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-center"
            />
            <p className="text-slate-500 text-base sm:text-lg mt-3 mb-12 text-center">
                What creators and designers are saying about Imagify
            </p>

            <div className="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                {testimonialsData.map((testimonial, index) => (
                    <SpotlightCard
                        key={index}
                        className="testimonial-card rounded-2xl bg-white/75 backdrop-blur-md p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1.5 transition-all duration-300"
                    >
                        <div className="flex flex-col items-center text-center h-full">
                            <div className="relative">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="rounded-full w-14 h-14 object-cover ring-2 ring-blue-100 shadow-sm"
                                />
                            </div>

                            <h3 className="text-lg font-semibold text-slate-900 mt-4">
                                {testimonial.name}
                            </h3>
                            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-0.5 mb-3">
                                {testimonial.role}
                            </p>

                            <div className="flex gap-1 mb-4">
                                {Array(testimonial.stars)
                                    .fill()
                                    .map((_, starIdx) => (
                                        <img
                                            key={starIdx}
                                            src={assets.rating_star}
                                            alt=""
                                            className="w-4 h-4"
                                        />
                                    ))}
                            </div>

                            <p className="text-sm leading-relaxed text-slate-600">
                                &ldquo;{testimonial.text}&rdquo;
                            </p>
                        </div>
                    </SpotlightCard>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
