import React, { useEffect, useRef, useState } from "react";

const Ribbons = ({
    colors = ["#3847ff", "#7c84ff", "#c7cbff"],
    thickness = 30,
    length = 1.4,
    baseSpring = 0.035,
    baseFriction = 0.88,
    offsetFactor = 0.04,
    enableFade = true,
    className = "",
}) => {
    const canvasRef = useRef(null);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (!reducedMotion) {
            setEnabled(true);
        }
    }, []);

    useEffect(() => {
        if (!enabled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
        };
        resize();

        const pointCount = Math.max(
            18,
            Math.round(32 * Math.max(0.4, length))
        );
        const center = (colors.length - 1) / 2;

        const lines = colors.map((color, index) => {
            const spring = baseSpring + (Math.random() - 0.5) * 0.012;
            const friction = baseFriction + (Math.random() - 0.5) * 0.03;
            const offset = {
                x: (index - center) * offsetFactor * 160,
                y: (index - center) * offsetFactor * 90,
            };
            const points = Array.from({ length: pointCount }, () => ({
                x: width / 2,
                y: height / 2,
            }));
            return {
                color,
                spring,
                friction,
                offset,
                vx: 0,
                vy: 0,
                points,
                widthScale: 1 - index * 0.14,
            };
        });

        const mouse = {
            x: width / 2,
            y: height / 2,
            active: false,
        };

        const updateMouse = (clientX, clientY) => {
            if (!mouse.active) {
                lines.forEach((line) => {
                    line.points.forEach((p) => {
                        p.x = clientX + line.offset.x;
                        p.y = clientY + line.offset.y;
                    });
                });
            }
            mouse.x = clientX;
            mouse.y = clientY;
            mouse.active = true;
        };

        const onMouseMove = (e) => updateMouse(e.clientX, e.clientY);
        const onTouchMove = (e) => {
            if (e.touches && e.touches[0]) {
                updateMouse(e.touches[0].clientX, e.touches[0].clientY);
            }
        };

        const hexToRgba = (hex, alpha) => {
            const clean = hex.replace("#", "");
            const full =
                clean.length === 3
                    ? clean
                          .split("")
                          .map((c) => c + c)
                          .join("")
                    : clean;
            const num = parseInt(full, 16);
            if (Number.isNaN(num)) return `rgba(56, 71, 255, ${alpha})`;
            const r = (num >> 16) & 255;
            const g = (num >> 8) & 255;
            const b = num & 255;
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        };

        const drawTaperedRibbon = (line) => {
            const pts = line.points;
            if (pts.length < 2) return;

            const leftEdge = [];
            const rightEdge = [];
            const maxHalfW = (thickness * line.widthScale) / 2;

            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                const prev = pts[Math.max(0, i - 1)];
                const next = pts[Math.min(pts.length - 1, i + 1)];

                let dx = next.x - prev.x;
                let dy = next.y - prev.y;
                const dist = Math.hypot(dx, dy) || 1;
                dx /= dist;
                dy /= dist;

                const nx = -dy;
                const ny = dx;

                const progress = 1 - i / (pts.length - 1);
                // Smooth taper: rounded head -> full body -> fine tail
                const taper =
                    i === 0
                        ? 0.45
                        : Math.pow(progress, 1.35);
                const halfW = maxHalfW * taper;

                leftEdge.push({
                    x: p.x + nx * halfW,
                    y: p.y + ny * halfW,
                });
                rightEdge.push({
                    x: p.x - nx * halfW,
                    y: p.y - ny * halfW,
                });
            }

            ctx.beginPath();
            ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
            for (let i = 1; i < leftEdge.length; i++) {
                const prev = leftEdge[i - 1];
                const curr = leftEdge[i];
                const mx = (prev.x + curr.x) / 2;
                const my = (prev.y + curr.y) / 2;
                ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
            }
            const lastLeft = leftEdge[leftEdge.length - 1];
            ctx.lineTo(lastLeft.x, lastLeft.y);

            for (let i = rightEdge.length - 1; i >= 1; i--) {
                const curr = rightEdge[i];
                const prev = rightEdge[i - 1];
                const mx = (curr.x + prev.x) / 2;
                const my = (curr.y + prev.y) / 2;
                ctx.quadraticCurveTo(curr.x, curr.y, mx, my);
            }
            ctx.lineTo(rightEdge[0].x, rightEdge[0].y);
            ctx.closePath();

            if (enableFade) {
                const head = pts[0];
                const tail = pts[pts.length - 1];
                const grad = ctx.createLinearGradient(
                    head.x,
                    head.y,
                    tail.x,
                    tail.y
                );
                grad.addColorStop(0, hexToRgba(line.color, 0.85));
                grad.addColorStop(0.55, hexToRgba(line.color, 0.55));
                grad.addColorStop(1, hexToRgba(line.color, 0.0));
                ctx.fillStyle = grad;
            } else {
                ctx.fillStyle = hexToRgba(line.color, 0.75);
            }

            ctx.fill();
        };

        let rafId = null;
        const render = () => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            if (mouse.active) {
                for (let l = lines.length - 1; l >= 0; l--) {
                    const line = lines[l];
                    const pts = line.points;

                    const targetX = mouse.x + line.offset.x;
                    const targetY = mouse.y + line.offset.y;

                    line.vx = (line.vx + (targetX - pts[0].x) * line.spring) * line.friction;
                    line.vy = (line.vy + (targetY - pts[0].y) * line.spring) * line.friction;
                    pts[0].x += line.vx;
                    pts[0].y += line.vy;

                    const followSpeed = Math.max(0.28, Math.min(0.68, 0.52 / Math.max(0.7, length * 0.75)));
                    for (let i = 1; i < pts.length; i++) {
                        pts[i].x += (pts[i - 1].x - pts[i].x) * followSpeed;
                        pts[i].y += (pts[i - 1].y - pts[i].y) * followSpeed;
                    }

                    drawTaperedRibbon(line);
                }
            }

            rafId = requestAnimationFrame(render);
        };

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMouseMove, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        rafId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("touchmove", onTouchMove);
        };
    }, [
        enabled,
        colors,
        thickness,
        length,
        baseSpring,
        baseFriction,
        offsetFactor,
        enableFade,
    ]);

    if (!enabled) return null;

    return (
        <div
            className={`pointer-events-none fixed inset-0 z-[9999] overflow-hidden ${className}`}
        >
            <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
    );
};

export default Ribbons;
