import React, { useContext, useEffect, useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import ParticleText from "./motion/ParticleText";
import MaskedHeading from "./motion/MaskedHeading";
import CircularCarousel from "./motion/CircularCarousel";
import MagneticButton from "./motion/MagneticButton";

const carouselItems = [
    {
        src: assets.IMG,
        alt: "Futuristic humanoid robot thinking",
        title: "Thinker",
        subtitle: "Concept Art",
    },
    {
        src: assets.sample_img_1,
        alt: "Neon cyberpunk robot in rain",
        title: "Cyber Street",
        subtitle: "Sci-Fi",
    },
    {
        src: assets.IMG2,
        alt: "Cute monster chef baking birthday cake",
        title: "Chef Monster",
        subtitle: "3D Illustration",
    },
    {
        src: assets.sample_img_2,
        alt: "Dreamscape pastel illustration",
        title: "Dreamscape",
        subtitle: "Fantasy",
    },
    {
        src: assets.IMG3,
        alt: "Stylized 3D character studying at desk",
        title: "Study Time",
        subtitle: "Character",
    },
    {
        src: assets.IMG4,
        alt: "Minimalist studio robotics portrait",
        title: "Studio Bot",
        subtitle: "Portrait",
    },
];

const Header = () => {
    const { user, setShowLogin } = useContext(AppContext);
    const navigate = useNavigate();
    const heroRef = useRef(null);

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
        if (reducedMotion || !heroRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".hero-sub",
                { opacity: 0, y: 14 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    delay: 0.25,
                    ease: "power3.out",
                }
            );

            gsap.fromTo(
                ".hero-cta-row",
                { opacity: 0, y: 14 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    delay: 0.35,
                    ease: "power3.out",
                }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="flex flex-col justify-center items-center text-center pt-10 pb-12 sm:pt-14 sm:pb-16"
        >
            <MaskedHeading
                text="Best text to image generator"
                fillScale={1.3}
                parallax={34}
                reveal="scale"
                trigger="view"
                spotlight
                spotlightRadius={180}
                outline
            />

            <div className="w-full max-w-4xl mx-auto mt-6">
                <ParticleText
                    text="Turn text to image, in seconds."
                    highlightWord="image"
                    particleSize={2}
                    density={3}
                    color="#0f172a"
                    highlightColor="#06b6d4"
                    gradientColors={["#2563eb", "#06b6d4", "#4f46e5"]}
                    highlightMode="motion"
                    shape="circle"
                    intro="gather"
                    scatter={180}
                    gatherDuration={1600}
                    stagger={420}
                    clickBurst
                    burstStrength={1}
                    pointerRepel={40}
                    repelRadius={120}
                    idleDrift={0.7}
                    trigger="hover"
                    fontSize="clamp(2.35rem, 6vw, 4.75rem)"
                    fontWeight={800}
                    fontFamily="Outfit, sans-serif"
                    glow
                />
            </div>

            <p className="hero-sub text-center text-base sm:text-lg text-slate-600 max-w-xl mx-auto mt-3 leading-relaxed">
                Unleash your creativity with AI. Turn your imagination into
                visual art in seconds — just type your prompt and watch the
                magic happen.
            </p>

            <div className="hero-cta-row flex flex-wrap items-center justify-center gap-4 mt-8">
                <div className="btn-glow-wrap">
                    <MagneticButton
                        onClick={onClickHandler}
                        className="sm:text-base font-medium text-white bg-slate-900 hover:bg-slate-800 px-8 sm:px-10 py-3.5 flex items-center gap-2.5 rounded-full shadow-lg shadow-slate-900/20"
                    >
                        <span>Generate Images</span>
                        <img className="h-5" src={assets.star_group} alt="" />
                    </MagneticButton>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/buy")}
                    className="sm:text-base font-medium text-slate-700 bg-white/80 backdrop-blur-md hover:bg-white border border-slate-200/90 px-7 py-3.5 rounded-full shadow-sm hover:shadow transition-all duration-300"
                >
                    View Plans
                </button>
            </div>

            <div className="mt-6 w-full max-w-5xl mx-auto">
                <CircularCarousel
                    items={carouselItems}
                    preset="cylinder"
                    intro="rise"
                    cardWidth={220}
                    aspectRatio={1}
                    speed={14}
                    captions
                    onItemClick={onClickHandler}
                />
                <p className="-mt-4 text-xs sm:text-sm font-medium text-slate-500">
                    Generated images from{" "}
                    <span className="text-slate-800 font-semibold">imagify</span>
                </p>
            </div>
        </section>
    );
};

export default Header;
