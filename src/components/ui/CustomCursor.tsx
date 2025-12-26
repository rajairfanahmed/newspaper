"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
    const [variant, setVariant] = useState("default");

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 700 };
    const clickSpringConfig = { damping: 20, stiffness: 300 };

    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX - 16); // Center the 32px cursor
            mouseY.set(e.clientY - 16);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            // Check for interactive elements or explicit data-cursor attributes
            const isLink = target.closest('a, button, [role="button"], input, textarea');
            const cursorType = target.closest('[data-cursor]')?.getAttribute('data-cursor');

            if (cursorType) {
                setVariant(cursorType);
            } else if (isLink) {
                setVariant("pointer");
            } else {
                setVariant("default");
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [mouseX, mouseY]);

    const variants = {
        default: {
            height: 12,
            width: 12,
            x: 10,
            y: 10,
            backgroundColor: "var(--color-ink)",
            mixBlendMode: "normal" as const,
        },
        pointer: {
            height: 64,
            width: 64,
            x: -16,
            y: -16,
            backgroundColor: "var(--color-voltage)",
            mixBlendMode: "difference" as const,
            opacity: 0.8,
        },
        text: {
            height: 32,
            width: 4,
            x: 14,
            y: 0,
            backgroundColor: "var(--color-voltage)",
        },
    };

    return (
        <motion.div
            className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full will-change-transform hidden md:block" // Hidden on mobile
            style={{
                translateX: cursorX,
                translateY: cursorY,
            }}
            variants={variants}
            animate={variant}
            transition={{ type: "spring", ...springConfig }}
        />
    );
}
