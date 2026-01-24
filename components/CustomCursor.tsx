"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const CustomCursor = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    useGSAP(() => {
        // Move cursor and follower
        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out",
            });
            gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3, // Slower for trailing effect
                ease: "power2.out",
            });
        };

        window.addEventListener("mousemove", moveCursor);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
        };
    });

    // Handle hover states for interactive elements
    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button") || target.classList.contains("cursor-pointer")) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mouseover", handleMouseOver);
        return () => window.removeEventListener("mouseover", handleMouseOver);
    }, []);

    useGSAP(() => {
        if (isHovering) {
            gsap.to(followerRef.current, {
                scale: 1.5,
                backgroundColor: "rgba(212, 175, 55, 0.2)", // Aurora gold transparent
                borderColor: "transparent",
                duration: 0.3,
            });
            gsap.to(cursorRef.current, {
                scale: 0.5,
                duration: 0.3,
            });
        } else {
            gsap.to(followerRef.current, {
                scale: 1,
                backgroundColor: "transparent",
                borderColor: "#D4AF37", // Aurora Gold border
                duration: 0.3,
            });
            gsap.to(cursorRef.current, {
                scale: 1,
                duration: 0.3,
            });
        }
    }, [isHovering]);

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
            {/* Main Dot */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora-gold"
            />
            {/* Follower Ring */}
            <div
                ref={followerRef}
                className="fixed top-0 left-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-aurora-gold"
            />
        </div>
    );
};

export default CustomCursor;
