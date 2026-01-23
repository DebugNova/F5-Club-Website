"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollSection from "../ScrollSection";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { label: "Championship Wins", value: 3 },
    { label: "League Goals", value: 237 },
    { label: "Finals Spectators", value: 70 },
    { label: "India Rank", value: 1 },
];

const Achievements = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (!containerRef.current) return;

            const counters = gsap.utils.toArray<HTMLElement>(".stat-value");

            counters.forEach((counter) => {
                const targetValue = parseInt(counter.getAttribute("data-value") || "0", 10);

                gsap.to(counter, {
                    innerText: targetValue,
                    duration: 2,
                    snap: { innerText: 1 },
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                        toggleActions: "play none none reverse",
                    },
                    onUpdate: function () {
                        counter.innerText = Math.ceil(this.targets()[0].innerText).toLocaleString();
                    }
                });
            });
        },
        { scope: containerRef }
    );

    return (
        <ScrollSection className="bg-black py-32 text-white relative">
            <div ref={containerRef} className="container mx-auto px-4 relative z-10 text-center">

                <div className="mb-20">
                    <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-aurora-gold to-yellow-900 uppercase">
                        Glory & Triumph
                    </h2>
                </div>

                {/* Central visual could be a trophy image */}
                <div className="flex flex-wrap justify-center gap-16 md:gap-32 items-center">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <span
                                className="stat-value text-7xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/10"
                                data-value={stat.value}
                            >
                                0
                            </span>
                            <span className="text-aurora-gold tracking-[0.2em] font-bold mt-4 uppercase">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-aurora-navy to-black opacity-50 -z-10" />
        </ScrollSection>
    );
};

export default Achievements;
