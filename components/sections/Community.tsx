"use client";

import { motion } from "framer-motion";
import ScrollSection from "../ScrollSection";

const Community = () => {
    return (
        <ScrollSection className="bg-aurora-navy py-32 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516731238428-354928d3ef74?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale" />
            <div className="absolute inset-0 bg-gradient-to-t from-aurora-navy via-transparent to-transparent" />

            <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter"
                >
                    More Than A Club.
                    <br />
                    <span className="text-aurora-gold">A Family.</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto"
                >
                    Join thousands of passionate fans in BLR INDIA COMP and across the world. Be part of our story.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <a
                        href="https://discord.gg/VPu4hCBdsM"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative px-8 py-4 bg-aurora-gold text-aurora-navy font-bold text-xl uppercase tracking-widest overflow-hidden rounded-full inline-block"
                    >
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                            Join The Journey
                        </span>
                        <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
                    </a>
                </motion.div>

                <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50">
                    <div className="text-white/50 text-sm tracking-widest uppercase text-center">
                        Instagram
                        <span className="block text-white font-bold mt-1">@F5_Club</span>
                    </div>
                    <div className="text-white/50 text-sm tracking-widest uppercase text-center">
                        Twitter
                        <span className="block text-white font-bold mt-1">@F5_Official</span>
                    </div>
                    <div className="text-white/50 text-sm tracking-widest uppercase text-center">
                        Youtube
                        <span className="block text-white font-bold mt-1">F5 Gaming</span>
                    </div>
                    <div className="text-white/50 text-sm tracking-widest uppercase text-center">
                        TikTok
                        <span className="block text-white font-bold mt-1">F5_India</span>
                    </div>
                </div>
            </div>
        </ScrollSection>
    );
};

export default Community;
