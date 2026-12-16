import React, { useEffect, useRef, useState } from "react";

const ParticleText = ({
    text = "Turn text to image, in seconds.",
    highlightWord = "image",
    particleSize = 2,
    density = 4,
    color = "#0f172a",
    highlightColor = "#06b6d4",
    gradientColors = ["#2563eb", "#06b6d4", "#4f46e5"],
    highlightMode = "motion",
    shape = "circle",
    intro = "gather",
    scatter = 180,
    gatherDuration = 1600,
    stagger = 420,
    clickBurst = true,
    burstStrength = 1,
    pointerRepel = 40,
    repelRadius = 120,
    idleDrift = 0.7,
    trigger = "hover",
    fontSize = "clamp(2.4rem, 6.2vw, 4.75rem)",
    fontWeight = 800,
    fontFamily = "Outfit, sans-serif",
    glow = true,
    className = "",
}) => {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(mq.matches);
        const onChange = (e) => setReducedMotion(e.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    useEffect(() => {
        if (reducedMotion) return;
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        let animationId = null;
        let particles = [];
        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pointer = { x: -9999, y: -9999, active: false };
        let startTime = performance.now();

        const resolveFontSizePx = (w) => {
            if (typeof fontSize === "number") return fontSize;
            const clampMatch = String(fontSize).match(
                /clamp\(\s*([\d.]+)rem\s*,\s*([\d.]+)vw\s*,\s*([\d.]+)rem\s*\)/i
            );
            if (clampMatch) {
                const minPx = parseFloat(clampMatch[1]) * 16;
                const vwPx = (parseFloat(clampMatch[2]) / 100) * window.innerWidth;
                const maxPx = parseFloat(clampMatch[3]) * 16;
                const fittedMax = Math.min(maxPx, w * 0.12);
                return Math.max(minPx, Math.min(fittedMax, vwPx));
            }
            return w < 520 ? 38 : 72;
        };

        const buildParticles = () => {
            const rect = container.getBoundingClientRect();
            width = Math.max(300, Math.floor(rect.width));
            height = Math.max(150, Math.floor(rect.height));
            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            const off = document.createElement("canvas");
            off.width = width;
            off.height = height;
            const octx = off.getContext("2d", { willReadFrequently: true });
            if (!octx) return;

            const pxSize = resolveFontSizePx(width);
            const resolvedFamily =
                fontFamily === "inherit"
                    ? getComputedStyle(container).fontFamily || "Outfit, sans-serif"
                    : fontFamily;
            const resolvedColor =
                color === "currentColor"
                    ? getComputedStyle(container).color || "#0f172a"
                    : color;

            octx.font = `${fontWeight} ${pxSize}px ${resolvedFamily}`;
            octx.textBaseline = "middle";
            octx.textAlign = "left";

            // Word-wrap into balanced lines
            const maxLineWidth = width * 0.92;
            const words = text.split(" ");
            const lines = [];
            let currentLine = "";

            for (const word of words) {
                const testLine = currentLine ? `${currentLine} ${word}` : word;
                if (
                    octx.measureText(testLine).width > maxLineWidth &&
                    currentLine
                ) {
                    lines.push(currentLine);
                    currentLine = word;
                } else {
                    currentLine = testLine;
                }
            }
            if (currentLine) lines.push(currentLine);

            const lineHeight = pxSize * 1.16;
            const totalTextHeight = lines.length * lineHeight;
            const startY = (height - totalTextHeight) / 2 + lineHeight / 2;

            // Draw each word so highlightWord gets the website's blue-cyan-indigo gradient
            lines.forEach((line, lineIdx) => {
                const lineY = startY + lineIdx * lineHeight;
                const totalLineW = octx.measureText(line).width;
                let cursorX = (width - totalLineW) / 2;
                const lineWords = line.split(" ");

                lineWords.forEach((w, wIdx) => {
                    const clean = w.replace(/[.,!?]/g, "").toLowerCase();
                    const isHighlight =
                        highlightWord &&
                        clean === highlightWord.toLowerCase();
                    const wordWidth = octx.measureText(w).width;

                    if (isHighlight) {
                        // Draw core word with gradient (keep trailing punctuation in base color)
                        const match = w.match(/^([a-zA-Z0-9-]+)(.*)$/);
                        const core = match ? match[1] : w;
                        const punct = match ? match[2] : "";
                        const coreW = octx.measureText(core).width;

                        const grad = octx.createLinearGradient(
                            cursorX,
                            lineY - pxSize / 2,
                            cursorX + coreW,
                            lineY + pxSize / 2
                        );
                        grad.addColorStop(0, gradientColors[0] || "#2563eb");
                        grad.addColorStop(0.5, gradientColors[1] || "#06b6d4");
                        grad.addColorStop(1, gradientColors[2] || "#4f46e5");
                        octx.fillStyle = grad;
                        octx.fillText(core, cursorX, lineY);

                        if (punct) {
                            octx.fillStyle = resolvedColor;
                            octx.fillText(punct, cursorX + coreW, lineY);
                        }
                    } else {
                        octx.fillStyle = resolvedColor;
                        octx.fillText(w, cursorX, lineY);
                    }

                    cursorX +=
                        wordWidth +
                        (wIdx < lineWords.length - 1
                            ? octx.measureText(" ").width
                            : 0);
                });
            });

            const imageData = octx.getImageData(0, 0, width, height).data;
            const step = Math.max(2, density);
            const nextParticles = [];

            for (let y = 0; y < height; y += step) {
                for (let x = 0; x < width; x += step) {
                    const idx = (y * width + x) * 4;
                    const alpha = imageData[idx + 3];
                    if (alpha > 110) {
                        const r = imageData[idx];
                        const g = imageData[idx + 1];
                        const b = imageData[idx + 2];
                        const baseHex = `rgba(${r}, ${g}, ${b}, ${
                            alpha / 255
                        })`;

                        const angle = Math.random() * Math.PI * 2;
                        const dist =
                            intro === "gather"
                                ? (0.35 + Math.random() * 0.65) * scatter
                                : 0;
                        const sx = x + Math.cos(angle) * dist;
                        const sy = y + Math.sin(angle) * dist;

                        nextParticles.push({
                            tx: x,
                            ty: y,
                            x: sx,
                            y: sy,
                            sx,
                            sy,
                            vx: 0,
                            vy: 0,
                            baseColor: baseHex,
                            delay: (x / Math.max(1, width)) * stagger,
                            phase: Math.random() * Math.PI * 2,
                            settled: intro !== "gather",
                        });
                    }
                }
            }

            particles = nextParticles;
            startTime = performance.now();
        };

        const render = (now) => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            const elapsed = now - startTime;
            const radiusSq = repelRadius * repelRadius;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                if (!p.settled) {
                    const localT = Math.max(
                        0,
                        Math.min(1, (elapsed - p.delay) / gatherDuration)
                    );
                    const ease = 1 - Math.pow(1 - localT, 3);
                    p.x = p.sx + (p.tx - p.sx) * ease;
                    p.y = p.sy + (p.ty - p.sy) * ease;
                    if (localT >= 1) p.settled = true;
                } else {
                    // Spring back to target
                    const dxHome = p.tx - p.x;
                    const dyHome = p.ty - p.y;
                    p.vx += dxHome * 0.085;
                    p.vy += dyHome * 0.085;

                    // Idle drift
                    if (idleDrift > 0) {
                        p.vx +=
                            Math.sin(now * 0.0018 + p.phase) *
                            0.035 *
                            idleDrift;
                        p.vy +=
                            Math.cos(now * 0.0015 + p.phase) *
                            0.035 *
                            idleDrift;
                    }

                    // Pointer repel
                    if (pointer.active || trigger === "always") {
                        const dx = p.x - pointer.x;
                        const dy = p.y - pointer.y;
                        const distSq = dx * dx + dy * dy;
                        if (distSq < radiusSq && distSq > 0.01) {
                            const dist = Math.sqrt(distSq);
                            const force =
                                ((repelRadius - dist) / repelRadius) *
                                (pointerRepel * 0.08);
                            p.vx += (dx / dist) * force;
                            p.vy += (dy / dist) * force;
                        }
                    }

                    p.vx *= 0.82;
                    p.vy *= 0.82;
                    p.x += p.vx;
                    p.y += p.vy;
                }

                const speed = Math.abs(p.vx) + Math.abs(p.vy);
                const inMotion =
                    highlightMode === "motion" && (speed > 0.45 || !p.settled);

                ctx.fillStyle = inMotion ? highlightColor : p.baseColor;
                if (glow && inMotion) {
                    ctx.shadowColor = highlightColor;
                    ctx.shadowBlur = 8;
                } else {
                    ctx.shadowBlur = 0;
                }

                if (shape === "square") {
                    ctx.fillRect(
                        p.x - particleSize / 2,
                        p.y - particleSize / 2,
                        particleSize,
                        particleSize
                    );
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, particleSize * 0.58, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.shadowBlur = 0;
            animationId = requestAnimationFrame(render);
        };

        const onPointerMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.active = true;
        };

        const onPointerLeave = () => {
            pointer.active = false;
            pointer.x = -9999;
            pointer.y = -9999;
        };

        const onClick = (e) => {
            if (!clickBurst) return;
            const rect = canvas.getBoundingClientRect();
            const cx = e.clientX - rect.left;
            const cy = e.clientY - rect.top;
            const burstR = repelRadius * 1.4;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.settled = true;
                const dx = p.x - cx;
                const dy = p.y - cy;
                const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                if (dist < burstR) {
                    const force =
                        ((burstR - dist) / burstR) * 14 * burstStrength;
                    p.vx += (dx / dist) * force + (Math.random() - 0.5) * 4;
                    p.vy += (dy / dist) * force + (Math.random() - 0.5) * 4;
                }
            }
        };

        buildParticles();
        animationId = requestAnimationFrame(render);

        const ro = new ResizeObserver(() => buildParticles());
        ro.observe(container);

        canvas.addEventListener("pointermove", onPointerMove, { passive: true });
        canvas.addEventListener("pointerleave", onPointerLeave);
        canvas.addEventListener("click", onClick);

        return () => {
            cancelAnimationFrame(animationId);
            ro.disconnect();
            canvas.removeEventListener("pointermove", onPointerMove);
            canvas.removeEventListener("pointerleave", onPointerLeave);
            canvas.removeEventListener("click", onClick);
        };
    }, [
        reducedMotion,
        text,
        highlightWord,
        particleSize,
        density,
        color,
        highlightColor,
        gradientColors,
        highlightMode,
        shape,
        intro,
        scatter,
        gatherDuration,
        stagger,
        clickBurst,
        burstStrength,
        pointerRepel,
        repelRadius,
        idleDrift,
        trigger,
        fontSize,
        fontWeight,
        fontFamily,
        glow,
    ]);

    if (reducedMotion) {
        return (
            <h1
                className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 text-center leading-[1.08] ${className}`}
            >
                Turn text to{" "}
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">
                    image
                </span>
                , in seconds.
            </h1>
        );
    }

    return (
        <div
            ref={containerRef}
            className={`relative w-full select-none ${className}`}
            style={{ height: "clamp(150px, 22vw, 230px)" }}
        >
            <h1 className="sr-only">{text}</h1>
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="block w-full h-full cursor-pointer"
            />
        </div>
    );
};

export default ParticleText;
