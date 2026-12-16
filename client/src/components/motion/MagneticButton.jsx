import React, { useRef } from "react";
import gsap from "gsap";

const MagneticButton = ({
    children,
    className = "",
    onClick,
    type = "button",
    disabled = false,
    strength = 0.28,
    ...props
}) => {
    const btnRef = useRef(null);

    const handleMouseMove = (e) => {
        if (disabled) return;
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        if (reducedMotion || !finePointer || !btnRef.current) return;

        const rect = btnRef.current.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);

        gsap.to(btnRef.current, {
            x: relX * strength,
            y: relY * strength,
            duration: 0.3,
            ease: "power2.out",
        });
    };

    const handleMouseLeave = () => {
        if (!btnRef.current) return;
        gsap.to(btnRef.current, {
            x: 0,
            y: 0,
            duration: 0.45,
            ease: "elastic.out(1, 0.45)",
        });
    };

    return (
        <button
            ref={btnRef}
            type={type}
            disabled={disabled}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`transition-transform active:scale-[0.97] will-change-transform ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default MagneticButton;
