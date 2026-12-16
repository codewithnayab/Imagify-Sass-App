import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
    return (
        <footer className="border-t border-slate-200/80 py-6 mt-16">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link to="/" className="shrink-0">
                        <img src={assets.logo} alt="Imagify" width={135} />
                    </Link>
                    <p className="border-l border-slate-300 pl-4 text-xs sm:text-sm text-slate-500 max-sm:hidden">
                        Copyright @codewithnayab.dev | All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-6 text-sm text-slate-500">
                    <Link to="/" className="hover:text-slate-900 transition-colors">
                        Home
                    </Link>
                    <Link to="/result" className="hover:text-slate-900 transition-colors">
                        Studio
                    </Link>
                    <Link to="/buy" className="hover:text-slate-900 transition-colors">
                        Pricing
                    </Link>
                </div>

                <div className="flex gap-2.5">
                    <a
                        href="#facebook"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Facebook"
                        className="p-1.5 rounded-full bg-white/80 border border-slate-200/80 shadow-sm hover:-translate-y-0.5 hover:shadow transition-all"
                    >
                        <img src={assets.facebook_icon} alt="" width={24} />
                    </a>
                    <a
                        href="#twitter"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Twitter"
                        className="p-1.5 rounded-full bg-white/80 border border-slate-200/80 shadow-sm hover:-translate-y-0.5 hover:shadow transition-all"
                    >
                        <img src={assets.twitter_icon} alt="" width={24} />
                    </a>
                    <a
                        href="#instagram"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Instagram"
                        className="p-1.5 rounded-full bg-white/80 border border-slate-200/80 shadow-sm hover:-translate-y-0.5 hover:shadow transition-all"
                    >
                        <img src={assets.instagram_icon} alt="" width={24} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
