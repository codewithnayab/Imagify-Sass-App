import React, { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import gsap from "gsap";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Login = () => {
    const [state, setState] = useState("Login");
    const { setShowLogin, backendUrl, setToken, setUser } =
        useContext(AppContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const modalRef = useRef(null);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            if (state === "Login") {
                const { data } = await axios.post(
                    backendUrl + "/api/user/login",
                    { email, password }
                );

                if (data.success) {
                    setToken(data.token);
                    setUser(data.user);
                    localStorage.setItem("token", data.token);
                    setShowLogin(false);
                } else {
                    toast.error(data.message);
                }
            } else {
                const { data } = await axios.post(
                    backendUrl + "/api/user/register",
                    { name, email, password }
                );

                if (data.success) {
                    setToken(data.token);
                    setUser(data.user);
                    localStorage.setItem("token", data.token);
                    setShowLogin(false);
                } else {
                    toast.error(data.message);
                }
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const onKeyDown = (e) => {
            if (e.key === "Escape") setShowLogin(false);
        };
        window.addEventListener("keydown", onKeyDown);

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (!reducedMotion && modalRef.current) {
            gsap.fromTo(
                modalRef.current,
                { opacity: 0, y: 28, scale: 0.96 },
                { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
            );
        }

        return () => {
            document.body.style.overflow = "unset";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [setShowLogin]);

    return (
        <div
            onClick={() => setShowLogin(false)}
            className="fixed inset-0 z-50 backdrop-blur-md bg-slate-950/45 flex justify-center items-center p-4"
        >
            <form
                ref={modalRef}
                onSubmit={onSubmitHandler}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md bg-white/95 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-white shadow-2xl text-slate-600"
            >
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 mb-3">
                        <img src={assets.logo_icon} alt="" className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl text-slate-900 font-bold tracking-tight">
                        {state}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        {state === "Login"
                            ? "Welcome back! Please sign in to continue."
                            : "Create your account to start generating."}
                    </p>
                </div>

                {state !== "Login" && (
                    <div className="border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 bg-slate-50/60 px-5 py-2.5 flex items-center gap-3 rounded-full mt-4 transition-all">
                        <img width={20} src={assets.profile_icon} alt="" className="opacity-70" />
                        <input
                            className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                            type="text"
                            placeholder="Full Name"
                            required
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                        />
                    </div>
                )}

                <div className="border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 bg-slate-50/60 px-5 py-2.5 flex items-center gap-3 rounded-full mt-4 transition-all">
                    <img src={assets.email_icon} alt="" className="w-4 opacity-70" />
                    <input
                        className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                        type="email"
                        placeholder="Email address"
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                    />
                </div>

                <div className="border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 bg-slate-50/60 px-5 py-2.5 flex items-center gap-3 rounded-full mt-4 transition-all">
                    <img src={assets.lock_icon} alt="" className="w-4 opacity-70" />
                    <input
                        className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                        type="password"
                        placeholder="Password"
                        required
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                    />
                </div>

                <p className="text-xs text-blue-600 hover:text-blue-700 my-4 cursor-pointer font-medium text-right">
                    Forgot Password?
                </p>

                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 w-full text-white font-medium py-3 rounded-full shadow-lg shadow-blue-600/25 transition-all active:scale-[0.99]"
                >
                    {submitting
                        ? "Please wait..."
                        : state === "Login"
                          ? "Login"
                          : "Create Account"}
                </button>

                {state === "Login" ? (
                    <p className="mt-6 text-center text-sm text-slate-500">
                        Don&apos;t have an account?{" "}
                        <span
                            className="text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
                            onClick={() => setState("Sign Up")}
                        >
                            Sign Up
                        </span>
                    </p>
                ) : (
                    <p className="mt-6 text-center text-sm text-slate-500">
                        Already have an account?{" "}
                        <span
                            className="text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
                            onClick={() => setState("Login")}
                        >
                            Login
                        </span>
                    </p>
                )}

                <button
                    type="button"
                    onClick={() => setShowLogin(false)}
                    aria-label="Close modal"
                    className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors"
                >
                    <img src={assets.cross_icon} alt="" className="w-3.5 h-3.5" />
                </button>
            </form>
        </div>
    );
};

export default Login;
