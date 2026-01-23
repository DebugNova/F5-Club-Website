"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollSection from "../ScrollSection";

gsap.registerPlugin(ScrollTrigger);

const philosophyPoints = [
    { title: "High Press", desc: "We don't wait for the game to come to us. We take the initiative, applying immediate pressure to win back possession high up the pitch." },
    { title: "Lethal Counters", desc: "Transitioning from defense to attack with explosive speed. Our goal is to capitalize on turnover moments and find the net within seconds." },
    { title: "Total Football", desc: "Fluidity is our foundation. Players interchange positions seamlessly, creating overloads and breaking down stubborn defenses." },
    { title: "Youth Driven", desc: "Investing in the next generation. We believe in nurturing young talent and giving them the platform to shine on the biggest stages." },
];

const Philosophy = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (!containerRef.current) return;

            const items = gsap.utils.toArray<HTMLElement>(".philosophy-item");

            gsap.from(items, {
                opacity: 0,
                x: -50,
                stagger: 0.2,
                duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                    end: "bottom 80%",
                    toggleActions: "play none none reverse",
                },
            });
        },
        { scope: containerRef }
    );

    return (
        <ScrollSection className="bg-aurora-navy py-24">
            <div ref={containerRef} className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center gap-16">

                {/* Left: Text */}
                <div className="w-full md:w-1/2 space-y-12">
                    <div className="overflow-hidden">
                        <h2 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-4">
                            Our Philosophy
                        </h2>
                        <div className="h-1 w-24 bg-aurora-gold"></div>
                    </div>

                    <div className="space-y-8">
                        {philosophyPoints.map((point, i) => (
                            <div key={i} className="philosophy-item group cursor-default">
                                <h3 className="text-3xl text-white font-bold group-hover:text-aurora-gold transition-colors duration-300">
                                    {point.title}
                                </h3>
                                <p className="text-xl text-white/60 mt-2">
                                    {point.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Visual */}
                <div className="w-full md:w-1/2 h-[600px] relative rounded-lg overflow-hidden group">
                    {/* Placeholder for video/image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-aurora-navy via-transparent to-transparent z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1000&auto=format&fit=crop"
                        alt="Tactics Board"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute bottom-8 left-8 z-20">
                        <div className="text-aurora-gold font-mono text-sm tracking-widest uppercase mb-2">
                            Tactical Analysis
                        </div>
                        <div className="text-white text-2xl font-bold">
                            Precision & Pace
                        </div>
                    </div>
                </div>

            </div>
        </ScrollSection>
    );
};

export default Philosophy;
