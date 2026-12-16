import React, { useContext, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import MagneticButton from "./motion/MagneticButton";
import SplitText from "./motion/SplitText";

gsap.registerPlugin(ScrollTrigger);

const GenerateBtn = () => {
    const { user, setShowLogin } = useContext(AppContext);
    const navigate = useNavigate();
    const ctaRef = useRef(null);

    const onClickHandler = () => {
        if (user) {
            navigate("/result");
        } else {
            setShowLogin(true);
        }
    };

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !ctaRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".cta-banner",
                { opacity: 0, y: 36, scale: 0.98 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".cta-banner",
                        start: "top 85%",
                        once: true,
                    },
                }
            );
        }, ctaRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={ctaRef} className="pb-14 pt-6">
            <div className="cta-banner relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:py-20 text-center shadow-2xl shadow-slate-900/15 max-w-5xl mx-auto">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/30 via-cyan-400/25 to-indigo-500/30 blur-3xl"
                />

                <div className="relative z-10 flex flex-col items-center">
                    <SplitText
                        as="h2"
                        text="See the Magic. Try Now"
                        highlightWord="Magic."
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4"
                    />
                    <p className="text-slate-300 text-sm sm:text-base max-w-md mb-8">
                        Start turning your prompts into studio-grade visuals in
                        seconds.
                    </p>

                    <div className="btn-glow-wrap">
                        <MagneticButton
                            onClick={onClickHandler}
                            className="inline-flex items-center gap-2.5 px-10 py-3.5 rounded-full bg-white text-slate-900 font-semibold text-sm sm:text-base hover:bg-slate-100 shadow-lg"
                        >
                            <span>Generate Images</span>
                            <img
                                src={assets.star_group}
                                alt=""
                                className="h-5 brightness-0"
                            />
                        </MagneticButton>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GenerateBtn;
