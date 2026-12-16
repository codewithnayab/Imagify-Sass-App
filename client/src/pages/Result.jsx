import React, { useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import MagneticButton from "../components/motion/MagneticButton";

const samplePrompts = [
    "Futuristic neon Tokyo street in rain, 8k",
    "Minimalist 3D frosted glass sculpture, studio light",
    "Cinematic golden hour editorial portrait",
    "Isometric cozy developer desk with warm lamp",
];

const Result = () => {
    const { generateImage } = useContext(AppContext);

    const [image, setImage] = useState(assets.IMG4);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState("");
    const imageWrapRef = useRef(null);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;
        setLoading(true);

        const generated = await generateImage(input.trim());
        if (generated) {
            setIsImageLoaded(true);
            setImage(generated);
        }

        setLoading(false);
    };

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !imageWrapRef.current || !isImageLoaded) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                imageWrapRef.current,
                { opacity: 0.4, scale: 0.96 },
                { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }
            );
        }, imageWrapRef);

        return () => ctx.revert();
    }, [image, isImageLoaded]);

    return (
        <form
            onSubmit={onSubmitHandler}
            className="flex flex-col min-h-[84vh] justify-center items-center py-10"
        >
            <div className="text-center mb-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full">
                    AI Image Studio
                </span>
                <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
                    Describe your imagination
                </h1>
            </div>

            {/* Preview Canvas */}
            <div ref={imageWrapRef} className="relative group">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-cyan-400/15 to-indigo-500/20 blur-2xl opacity-70" />
                <div className="relative overflow-hidden rounded-3xl bg-white/85 backdrop-blur-md p-2.5 border border-white shadow-2xl shadow-slate-900/10">
                    <div className="relative overflow-hidden rounded-2xl">
                        <img
                            src={image}
                            alt="AI generated preview"
                            className={`w-full max-w-sm sm:max-w-md aspect-square object-cover transition-all duration-500 ${
                                loading ? "scale-[1.02] blur-[2px] brightness-90" : ""
                            }`}
                        />

                        {loading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/25 backdrop-blur-[1px]">
                                <div className="animate-scan-beam absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-cyan-300/45 to-transparent" />
                                <div className="relative z-10 px-5 py-2.5 rounded-full bg-slate-900/90 text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-lg">
                                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-ping" />
                                    <span>Generating artwork...</span>
                                </div>
                            </div>
                        )}

                        <span
                            className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 ${
                                loading
                                    ? "w-full transition-all duration-[10s] ease-linear"
                                    : "w-0"
                            }`}
                        />
                    </div>
                </div>
            </div>

            {!isImageLoaded && (
                <div className="w-full max-w-2xl mt-9 flex flex-col items-center">
                    <div className="flex items-center w-full bg-white/90 backdrop-blur-md border border-slate-200/90 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 p-1.5 rounded-full shadow-lg shadow-slate-900/5 transition-all">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder="Describe what you want to generate..."
                            className="flex-1 bg-transparent outline-none px-5 sm:px-6 py-2.5 text-sm sm:text-base text-slate-800 placeholder:text-slate-400"
                        />
                        <div className="btn-glow-wrap shrink-0">
                            <MagneticButton
                                type="submit"
                                disabled={loading || !input.trim()}
                                className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-medium px-6 sm:px-10 py-3 rounded-full shadow-md"
                            >
                                {loading ? "Generating..." : "Generate"}
                            </MagneticButton>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2 mt-5">
                        {samplePrompts.map((promptText, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setInput(promptText)}
                                className="text-xs text-slate-600 hover:text-slate-900 bg-white/75 hover:bg-white border border-slate-200/80 px-3.5 py-1.5 rounded-full shadow-sm transition-all"
                            >
                                {promptText}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {isImageLoaded && (
                <div className="flex gap-3 flex-wrap justify-center text-sm mt-9">
                    <button
                        type="button"
                        onClick={() => setIsImageLoaded(false)}
                        className="bg-white/90 hover:bg-white border border-slate-300 text-slate-800 font-medium px-8 py-3 rounded-full shadow-sm hover:shadow transition-all cursor-pointer"
                    >
                        Generate Another
                    </button>
                    <div className="btn-glow-wrap">
                        <a
                            href={image}
                            download="imagify-generated.png"
                            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-9 py-3 rounded-full shadow-lg shadow-slate-900/15 transition-all cursor-pointer"
                        >
                            Download PNG
                        </a>
                    </div>
                </div>
            )}
        </form>
    );
};

export default Result;
