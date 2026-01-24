import { Instagram, Twitter, Youtube, Gamepad2 } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Instagram, label: "Instagram" },
        { icon: Twitter, label: "Twitter" },
        { icon: Youtube, label: "Youtube" },
        { icon: Gamepad2, label: "TikTok" },
    ];

    return (
        <footer className="bg-[#05070c] py-12 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Copyright */}
                <div className="text-white/40 text-sm font-light tracking-wide text-center md:text-left">
                    &copy; 2025 F5 Club. All rights reserved.
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-8">
                    {socialLinks.map((social, index) => (
                        <div
                            key={index}
                            className="group relative p-2 transition-colors duration-300 cursor-pointer"
                            aria-label={social.label}
                        >
                            <social.icon
                                size={20}
                                className="text-white/50 group-hover:text-aurora-gold transition-colors duration-300"
                            />
                            {/* Subtle Glow on Hover */}
                            <div className="absolute inset-0 bg-aurora-gold/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100 pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
