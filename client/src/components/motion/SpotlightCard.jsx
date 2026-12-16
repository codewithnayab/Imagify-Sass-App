import React, { useRef } from "react";

const SpotlightCard = ({ children, className = "", onClick }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cardRef.current.style.setProperty("--mouse-x", `${x}px`);
        cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onClick={onClick}
            className={`spotlight-card ${className}`}
        >
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
};

export default SpotlightCard;
