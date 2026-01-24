"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollSection from "../ScrollSection";

gsap.registerPlugin(ScrollTrigger);

const AboutOwner = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (!containerRef.current || !imageRef.current || !textRef.current) return;

            // Parallax for Image
            gsap.fromTo(
                imageRef.current,
                { y: 50 },
                {
                    y: -50,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                }
            );

            // Parallax for Text (diff speed)
            gsap.fromTo(
                textRef.current,
                { y: 100 },
                {
                    y: -20,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1,
                    },
                }
            );

            // Reveal Animation
            const elements = textRef.current.children;
            gsap.from(elements, {
                opacity: 0,
                y: 30,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 60%",
                    toggleActions: "play none none reverse",
                },
            });
        },
        { scope: containerRef }
    );

    return (
        <ScrollSection className="py-32 bg-aurora-navy relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-aurora-gold/5 to-transparent pointer-events-none" />

            <div ref={containerRef} className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">

                {/* Text Content */}
                <div ref={textRef} className="w-full md:w-1/2 space-y-8 order-2 md:order-1">
                    <div>
                        <h3 className="text-aurora-gold font-mono text-sm tracking-[0.3em] uppercase mb-4">
                            The Visionary
                        </h3>
                        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
                            NOVA
                        </h2>
                        <div className="h-1 w-24 bg-aurora-gold mt-6"></div>
                    </div>

                    <div className="space-y-6">
                        <p className="text-2xl text-white font-light italic">
                            Owner of BLR INDIA COMP
                        </p>
                        <p className="text-lg text-white/70 leading-relaxed max-w-xl">
                            A relentless force in the world of competitive Roblox football. Driving BLR INDIA COMP to new heights with unmatched passion and strategic brilliance. Not just a leader, but a symbol of ambition and precision.
                        </p>
                    </div>

                    <div className="pt-4">
                        <div className="inline-block border border-aurora-gold/30 rounded-full px-6 py-2">
                            <span className="text-aurora-gold text-sm uppercase tracking-widest">Est. 2024</span>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end order-1 md:order-2">
                    <div className="relative w-full max-w-[500px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 group transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(255,215,0,0.3)] hover:border-aurora-gold/50">
                        <div className="absolute inset-0 bg-gradient-to-t from-aurora-navy/80 via-transparent to-transparent z-10" />
                        <img
                            ref={imageRef}
                            src="/images/nova-boss.png"
                            alt="Nova - Owner"
                            className="w-full h-[120%] object-cover object-top -mt-[10%]"
                        />
                        <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="text-white/50 text-xs tracking-widest uppercase">F5 Club President</span>
                        </div>
                    </div>
                </div>

            </div>
        </ScrollSection>
    );
};

export default AboutOwner;
