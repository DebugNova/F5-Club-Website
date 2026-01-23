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

            const cards = gsap.utils.toArray<HTMLElement>(".stat-card");
            const counters = gsap.utils.toArray<HTMLElement>(".stat-value");

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                }
            });

            // Header Reveal
            tl.from(".achievements-header", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            });

            // Cards Stagger
            tl.from(cards, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            }, "-=0.4");

            // Counter Animation
            counters.forEach((counter) => {
                const targetValue = parseInt(counter.getAttribute("data-value") || "0", 10);

                // Animate specifically on the object property to valid DOM innerText update
                const val = { value: 0 };
                gsap.to(val, {
                    value: targetValue,
                    duration: 2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                    },
                    onUpdate: () => {
                        counter.innerText = Math.ceil(val.value).toLocaleString();
                    }
                });
            });
        },
        { scope: containerRef }
    );

    return (
        <ScrollSection className="bg-black py-32 text-white relative">
            <div ref={containerRef} className="container mx-auto px-4 relative z-10 text-center">

                <div className="achievements-header mb-20 space-y-6">
                    <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-aurora-gold to-yellow-900 uppercase">
                        Glory & Triumph
                    </h2>
                    <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto font-light leading-relaxed">
                        A Legacy of Excellence. Defining the standard for competitive gameplay through consistency, skill, and unwavering determination.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="stat-card flex flex-col items-center justify-center p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 group"
                        >
                            <span
                                className="stat-value text-6xl md:text-7xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300 inline-block"
                                data-value={stat.value}
                            >
                                0
                            </span>
                            <span className="text-aurora-gold tracking-[0.2em] font-bold text-sm uppercase">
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
