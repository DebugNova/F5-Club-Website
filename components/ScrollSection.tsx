"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ScrollSectionProps {
    children: React.ReactNode;
    className?: string;
    pin?: boolean;
}

const ScrollSection = ({ children, className = "", pin = false }: ScrollSectionProps) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (pin && containerRef.current) {
                ScrollTrigger.create({
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=100%", // Pin for the duration of its height (effectively doubling scroll distance)
                    pin: true,
                    pinSpacing: true,
                });
            }
        },
        { scope: containerRef, dependencies: [pin] }
    );

    return (
        <section
            ref={containerRef}
            className={`relative min-h-screen w-full overflow-hidden ${className}`}
        >
            {children}
        </section>
    );
};

export default ScrollSection;
