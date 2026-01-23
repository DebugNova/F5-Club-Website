"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const frameCount = 160;

const HeroSequence = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            // Assuming file naming: ezgif-frame-001.jpg, ezgif-frame-010.jpg, ezgif-frame-100.jpg
            // Need to pad correctly: 001, 010, 100
            const formattedIndex = i.toString().padStart(3, "0");
            const img = new Image();
            img.src = `/updated-sequence/ezgif-frame-${formattedIndex}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImagesLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    useGSAP(
        () => {
            if (!imagesLoaded || !canvasRef.current || !containerRef.current) return;

            const canvas = canvasRef.current;
            const context = canvas.getContext("2d");
            if (!context) return;

            // Set canvas size (responsiveness handled by CSS, but internal resolution needs match)
            // For now, fixed high res or match window
            canvas.width = 1920;
            canvas.height = 1080;

            const frame = { index: 0 };

            const render = () => {
                const img = images[Math.floor(frame.index)];
                if (img) {
                    // "Cover" fit logic
                    const hRatio = canvas.width / img.width;
                    const vRatio = canvas.height / img.height;
                    const ratio = Math.max(hRatio, vRatio);
                    const centerShift_x = (canvas.width - img.width * ratio) / 2;
                    const centerShift_y = (canvas.height - img.height * ratio) / 2;

                    context.clearRect(0, 0, canvas.width, canvas.height);
                    context.drawImage(
                        img,
                        0,
                        0,
                        img.width,
                        img.height,
                        centerShift_x,
                        centerShift_y,
                        img.width * ratio,
                        img.height * ratio
                    );
                }
            };

            // Initial render
            render();

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=400%", // 4 screens worth of scroll
                    pin: true,
                    scrub: 0.5,
                    // markers: true, // debug
                },
            });

            tl.to(frame, {
                index: frameCount - 1,
                ease: "none",
                onUpdate: render,
            });

            // Text Overlays
            // Beat A: 0-25%
            tl.fromTo(".beat-a", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.1 }, 0.05);
            tl.to(".beat-a", { opacity: 0, y: -50, duration: 0.1 }, 0.25);

            // Beat B: 30-55%
            tl.fromTo(".beat-b", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.1 }, 0.30);
            tl.to(".beat-b", { opacity: 0, y: -50, duration: 0.1 }, 0.55);

            // Beat C: 60-90%
            tl.fromTo(".beat-c", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.1 }, 0.60);
            // Stay visible a bit longer at the end or fade out if needed.
            // The container ends at 100%, so let's fade out slightly before or let it pin out.
            // Actually 60-90% means it consumes 30% of the timeline.

        },
        { scope: containerRef, dependencies: [imagesLoaded] }
    );

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-aurora-navy overflow-hidden">
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-aurora-gold z-50">
                    Loading Cinematic Experience...
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover z-0 block"
            />

            {/* Overlays */}
            <div className="beat-a absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none opacity-0">
                <h1 className="text-7xl md:text-9xl font-bold uppercase tracking-tighter text-white text-center">
                    From Darkness
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-white/80 font-light tracking-widest">
                    Every legend begins in silence.
                </p>
            </div>

            <div className="beat-b absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none opacity-0">
                <h1 className="text-7xl md:text-9xl font-bold uppercase tracking-tighter text-white text-center">
                    We Rise
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-white/80 font-light tracking-widest">
                    Driven by passion. United by purpose.
                </p>
            </div>

            <div className="beat-c absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none opacity-0">
                <h1 className="text-7xl md:text-9xl font-bold uppercase tracking-tighter text-aurora-gold text-center glow-text">
                    This Is F5
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-white/80 font-light tracking-widest">
                    India&apos;s Top Competitive Club.
                </p>
            </div>

            {/* Scroll indicator maybe? */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm animate-bounce">
                SCROLL TO BEGIN
            </div>
        </div>
    );
};

export default HeroSequence;
