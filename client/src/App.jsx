import React, { useContext, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Home from "./pages/Home";
import BuyCredits from "./pages/BuyCredits";
import Result from "./pages/Result";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import AmbientBackground from "./components/motion/AmbientBackground";
import SplashCursor from "./components/motion/SplashCursor";
import { AppContext } from "./context/AppContext";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
    const { showLogin } = useContext(AppContext);
    const location = useLocation();
    const pageRef = useRef(null);
    const progressRef = useRef(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !pageRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                pageRef.current,
                { opacity: 0, y: 14 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    ease: "power2.out",
                    onComplete: () => ScrollTrigger.refresh(),
                }
            );
        }, pageRef);

        return () => ctx.revert();
    }, [location.pathname]);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion || !progressRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                progressRef.current,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: document.documentElement,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 0.25,
                    },
                }
            );
        }, progressRef);

        return () => ctx.revert();
    }, [location.pathname]);

    return (
        <div className="relative min-h-screen flex flex-col">
            <div
                ref={progressRef}
                aria-hidden="true"
                className="pointer-events-none fixed top-0 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 will-change-transform"
                style={{ transform: "scaleX(0)" }}
            />

            <AmbientBackground />
            <SplashCursor
                rainbow
                size={1}
                force={1}
                swirl={3}
                trail={1}
                clickSplash
            />
            <ToastContainer
                position="bottom-right"
                autoClose={3500}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="light"
            />
            <NavBar />
            {showLogin && <Login />}

            <main
                ref={pageRef}
                key={location.pathname}
                className="flex-1 px-4 sm:px-10 md:px-14 lg:px-28"
            >
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/result" element={<Result />} />
                    <Route path="/buy" element={<BuyCredits />} />
                </Routes>
            </main>

            <div className="px-4 sm:px-10 md:px-14 lg:px-28">
                <Footer />
            </div>
        </div>
    );
};

export default App;
