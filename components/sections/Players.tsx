"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollSection from "../ScrollSection";

gsap.registerPlugin(ScrollTrigger);

const players = [
    { name: "Z", pos: "Captain / CF", img: "/images/z.png" },
    { name: "Alex", pos: "CF", img: "/images/alex.png" },
    { name: "Nova", pos: "Wing", img: "/images/Nova.png" },
    { name: "Elite", pos: "Wing", img: "/images/elite.png" },
    { name: "PP Ninja", pos: "Wing", img: "/images/ppninja.png" },
    { name: "Fantasy", pos: "Wing", img: "/images/fantasy.png" },
    { name: "Naman", pos: "CM", img: "/images/naman.png" },
    { name: "Haru", pos: "CM / GK", img: "/images/haru.png" },
];

const ROTATION_RANGE = 20;
const HALF_ROTATION_RANGE = 20 / 2;

const TiltCard = ({ player, index }: { player: typeof players[0], index: number }) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x);
    const ySpring = useSpring(y);

    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
        const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

        const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
        const rY = mouseX / width - HALF_ROTATION_RANGE;

        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                transform,
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative h-[500px] w-full rounded-xl bg-aurora-navy border border-white/10 overflow-hidden cursor-pointer group"
        >
            <div
                style={{
                    transform: "translateZ(50px)",
                    transformStyle: "preserve-3d",
                }}
                className="absolute inset-0 z-10 grid place-content-center"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                <div className="absolute bottom-8 left-8 transform translate-z-20">
                    <h3 className="text-3xl font-bold text-white uppercase italic">{player.name}</h3>
                    <p className="text-aurora-gold tracking-widest text-sm font-bold mt-2">{player.pos}</p>
                </div>
            </div>
            <img
                src={player.img}
                alt={player.name}
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 border-2 border-aurora-gold opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
        </motion.div>
    );
};

const Players = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useGSAP(
        () => {
            if (!titleRef.current) return;

            const words = titleRef.current.children;

            // Title Animation
            gsap.from(words, {
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                    end: "top 40%",
                    scrub: 1,
                },
            });
        },
        { scope: containerRef }
    );

    return (
        <ScrollSection className="py-24 bg-[#080b14]">
            <div ref={containerRef} className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 ref={titleRef} className="text-5xl md:text-8xl font-black text-center text-white/5 uppercase mb-16 tracking-tighter select-none overflow-hidden">
                    <span className="inline-block translate-y-0">The</span>{" "}
                    <span className="inline-block translate-y-0 text-white/10">Squad</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {players.map((player, index) => (
                        <TiltCard key={index} player={player} index={index} />
                    ))}
                </div>
            </div>
        </ScrollSection>
    )
}

export default Players;
