"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollSection from "../ScrollSection";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
    { year: "FEB 2025", title: "The Foundation", desc: "Founded by the visionary Z, F5 Club emerged with a singular mission: to redefine competitive football on Roblox. A new era of professionalism and tactical brilliance begins." },
    { year: "MAR 2025", title: "SG Scrims", desc: "The first test of fire. Participating in high-level SG Scrims, the team honed its coordination and lethal counter-attacking style, gaining invaluable competitive experience." },
    { year: "AUG 2025", title: "Domination", desc: "Arrival on the big stage. Entered the relentless India Competitive Scene and immediately made an impact, dominating established teams with our signature 'Total Football' approach." },
    { year: "JAN 2026", title: "Top Club", desc: "The summit reached. Officially recognized as the #1 Club in Indian competition. A testament to months of hard work, discipline, and an unwavering winning mentality." },
];

const Origins = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useGSAP(
        () => {
            if (!containerRef.current) return;

            const cards = gsap.utils.toArray<HTMLElement>(".timeline-card");

            // Animate background parallax
            gsap.to(".origins-bg", {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // Animate cards staggering in
            gsap.from(cards, {
                x: 100,
                opacity: 0,
                stagger: 0.2,
                duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top center",
                    end: "center center",
                    scrub: 1,
                },
            });

            // Title reveal
            gsap.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                }
            })

        },
        { scope: containerRef }
    );

    return (
        <div ref={containerRef}>
            <ScrollSection className="flex flex-col justify-center items-center py-20 relative">
                {/* Background Parallax */}
                <div
                    className="origins-bg absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center brightness-[0.25]"
                    style={{ transform: "translateY(-10%)", height: "120%" }}
                />

                <div className="container mx-auto px-4 z-10">
                    <h2 ref={titleRef} className="text-5xl md:text-7xl font-bold text-white mb-16 text-center uppercase tracking-tighter">
                        Our Origins
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
                        {milestones.map((item, index) => (
                            <div
                                key={index}
                                className="timeline-card bg-white/5 backdrop-blur-sm p-8 border-l-4 border-aurora-gold hover:bg-white/10 transition-colors"
                            >
                                <span className="text-aurora-gold text-4xl font-bold block mb-2">{item.year}</span>
                                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-white/70">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollSection>
        </div>
    );
};

export default Origins;
