import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import MagneticButton from "./motion/MagneticButton";

const NavBar = () => {
    const { user, setShowLogin, logout, credit } = useContext(AppContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const onClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", onClickOutside);
        return () => document.removeEventListener("mousedown", onClickOutside);
    }, []);

    const isActive = (path) => location.pathname === path;

    return (
        <header
            className={`sticky top-0 z-40 transition-all duration-300 px-4 sm:px-10 md:px-14 lg:px-28 ${
                scrolled
                    ? "bg-white/75 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.04)] py-3"
                    : "bg-transparent py-4"
            }`}
        >
            <div className="flex items-center justify-between gap-4">
                <Link
                    to="/"
                    className="flex items-center gap-2 transition-transform duration-300 hover:scale-[1.02]"
                >
                    <img src={assets.logo} alt="Imagify" className="w-28 sm:w-32 lg:w-36" />
                </Link>

                <nav className="hidden md:flex items-center gap-1 bg-white/70 backdrop-blur-md border border-slate-200/80 rounded-full p-1 shadow-sm">
                    <Link
                        to="/"
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            isActive("/")
                                ? "bg-slate-900 text-white shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        Home
                    </Link>
                    <button
                        type="button"
                        onClick={() => (user ? navigate("/result") : setShowLogin(true))}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            isActive("/result")
                                ? "bg-slate-900 text-white shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        Studio
                    </button>
                    <Link
                        to="/buy"
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            isActive("/buy")
                                ? "bg-slate-900 text-white shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        Pricing
                    </Link>
                </nav>

                <div>
                    {user ? (
                        <div className="flex items-center gap-2.5 sm:gap-3.5">
                            <button
                                onClick={() => navigate("/buy")}
                                className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200/80 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full hover:border-blue-300 hover:shadow-sm transition-all duration-300"
                            >
                                <img src={assets.credit_star} alt="" className="w-4 sm:w-5" />
                                <p className="text-xs sm:text-sm font-medium text-slate-700">
                                    Credits Left:{" "}
                                    <span className="font-semibold text-blue-600">{credit}</span>
                                </p>
                            </button>

                            <p className="text-slate-600 text-sm font-medium max-sm:hidden pl-1">
                                Hi, {user.name}
                            </p>

                            <div className="relative" ref={menuRef}>
                                <button
                                    type="button"
                                    onClick={() => setMenuOpen((prev) => !prev)}
                                    aria-label="Account menu"
                                    className="flex items-center justify-center rounded-full ring-2 ring-white shadow-sm hover:ring-blue-200 transition-all"
                                >
                                    <img
                                        src={assets.profile_icon}
                                        alt="Profile"
                                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
                                    />
                                </button>

                                {menuOpen && (
                                    <div className="absolute right-0 mt-2.5 w-44 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-xl shadow-slate-900/10 p-1.5 z-50">
                                        <div className="px-3 py-2 border-b border-slate-100 sm:hidden">
                                            <p className="text-xs text-slate-400">Signed in as</p>
                                            <p className="text-sm font-medium text-slate-800 truncate">
                                                {user.name}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => navigate("/result")}
                                            className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100/80 rounded-xl transition-colors md:hidden"
                                        >
                                            Studio
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => navigate("/buy")}
                                            className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100/80 rounded-xl transition-colors"
                                        >
                                            Buy Credits
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setMenuOpen(false);
                                                logout();
                                            }}
                                            className="w-full text-left px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl transition-colors font-medium"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 sm:gap-5">
                            <button
                                type="button"
                                onClick={() => navigate("/buy")}
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors md:hidden"
                            >
                                Pricing
                            </button>
                            <div className="btn-glow-wrap">
                                <MagneticButton
                                    onClick={() => setShowLogin(true)}
                                    className="bg-slate-900 hover:bg-slate-800 text-white px-6 sm:px-8 py-2.5 text-sm font-medium rounded-full shadow-md shadow-slate-900/15"
                                >
                                    Login
                                </MagneticButton>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default NavBar;
