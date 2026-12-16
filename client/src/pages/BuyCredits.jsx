import React, { useContext, useEffect, useRef } from "react";
import gsap from "gsap";
import { assets, plans } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import SplitText from "../components/motion/SplitText";
import SpotlightCard from "../components/motion/SpotlightCard";
import MagneticButton from "../components/motion/MagneticButton";

const BuyCredits = () => {
    const { user } = useContext(AppContext);
    const gridRef = useRef(null);

    const purchaseCredits = () => {
        toast.info("Purchasing not available");
    };

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !gridRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".plan-card",
                { opacity: 0, y: 36 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    delay: 0.15,
                    ease: "power3.out",
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="min-h-[82vh] text-center pt-10 sm:pt-14 pb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-200/80 px-4 py-1.5 rounded-full mb-4">
                Our Plans
            </span>

            <SplitText
                as="h1"
                text="Choose the plan"
                scrollTrigger={false}
                className="text-center text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-3"
            />
            <p className="text-slate-500 text-base sm:text-lg max-w-md mx-auto mb-12">
                Scale your creativity with flexible credit packs
            </p>

            <div
                ref={gridRef}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left items-stretch"
            >
                {plans.map((item, index) => {
                    const isPopular = item.id === "Advanced";

                    return (
                        <SpotlightCard
                            key={index}
                            className={`plan-card rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                                isPopular
                                    ? "bg-slate-900 text-white border border-slate-800 shadow-2xl shadow-blue-900/15"
                                    : "bg-white/80 backdrop-blur-md text-slate-700 border border-slate-200/80 shadow-sm hover:shadow-xl"
                            }`}
                        >
                            <div className="flex flex-col h-full justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-5">
                                        <div
                                            className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                                                isPopular
                                                    ? "bg-white/10"
                                                    : "bg-blue-50 border border-blue-100"
                                            }`}
                                        >
                                            <img
                                                width={26}
                                                src={assets.logo_icon}
                                                alt=""
                                            />
                                        </div>
                                        {isPopular && (
                                            <span className="text-[11px] font-semibold uppercase tracking-wider bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-3 py-1 rounded-full">
                                                Most Popular
                                            </span>
                                        )}
                                    </div>

                                    <h2
                                        className={`text-xl font-bold ${
                                            isPopular
                                                ? "text-white"
                                                : "text-slate-900"
                                        }`}
                                    >
                                        {item.id}
                                    </h2>
                                    <p
                                        className={`text-sm mt-1 ${
                                            isPopular
                                                ? "text-slate-300"
                                                : "text-slate-500"
                                        }`}
                                    >
                                        {item.desc}
                                    </p>

                                    <div className="mt-6 pb-6 border-b border-slate-200/20">
                                        <span
                                            className={`text-4xl font-bold tracking-tight ${
                                                isPopular
                                                    ? "text-white"
                                                    : "text-slate-900"
                                            }`}
                                        >
                                            ${item.price}
                                        </span>
                                        <span
                                            className={`text-sm ml-1.5 ${
                                                isPopular
                                                    ? "text-slate-300"
                                                    : "text-slate-500"
                                            }`}
                                        >
                                            / {item.credits} credits
                                        </span>
                                    </div>

                                    <ul
                                        className={`mt-6 space-y-2.5 text-sm ${
                                            isPopular
                                                ? "text-slate-200"
                                                : "text-slate-600"
                                        }`}
                                    >
                                        <li className="flex items-center gap-2">
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                            {item.credits} AI Image Generations
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                            High-Resolution PNG Downloads
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                            Instant Cloud Processing
                                        </li>
                                    </ul>
                                </div>

                                <MagneticButton
                                    onClick={purchaseCredits}
                                    className={`w-full mt-8 text-sm font-semibold rounded-full py-3 transition-all ${
                                        isPopular
                                            ? "bg-white text-slate-900 hover:bg-slate-100 shadow-lg"
                                            : "bg-slate-900 text-white hover:bg-slate-800 shadow-md"
                                    }`}
                                >
                                    {user ? "Purchase" : "Get Started"}
                                </MagneticButton>
                            </div>
                        </SpotlightCard>
                    );
                })}
            </div>
        </section>
    );
};

export default BuyCredits;
