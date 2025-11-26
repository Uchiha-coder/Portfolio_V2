'use client';

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function ProfileCard() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;
        x.set(mouseXFromCenter / width);
        y.set(mouseYFromCenter / height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div className="h-full flex items-center justify-center p-8 bg-black/50 relative overflow-hidden">
            {/* Background Grid Effect for Left Panel */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative w-full max-w-[300px] aspect-[3/4] bg-zinc-900/80 border border-green-900/50 rounded-xl p-6 shadow-2xl cursor-pointer group backdrop-blur-sm"
            >
                {/* ID Card Header */}
                <div className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Identity Card</span>
                    </div>
                    <span className="text-green-500 font-mono text-xs">#4032</span>
                </div>

                <div style={{ transform: "translateZ(50px)" }} className="relative flex flex-col items-center text-center h-full">
                    {/* Avatar / Photo Placeholder */}
                    <div className="w-32 h-32 rounded-lg bg-zinc-800 mb-6 overflow-hidden border border-zinc-700 relative group-hover:border-green-500/50 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/Profile.jpg"
                            alt="Profile"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-1 tracking-wide">MOHAN</h2>
                    <p className="text-green-500 font-mono text-xs mb-8 uppercase tracking-widest">AI Software Engineer</p>

                    <div className="mt-auto w-full grid grid-cols-3 gap-4 border-t border-zinc-800 pt-6">
                        <a href="https://github.com/MohanKumar4032" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-green-400 transition-colors group/icon">
                            <Github size={18} className="group-hover/icon:scale-110 transition-transform" />
                            <span className="text-[8px] uppercase">Git</span>
                        </a>
                        <a href="https://in.linkedin.com/in/mohan-kumar-45838a20a" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-green-400 transition-colors group/icon">
                            <Linkedin size={18} className="group-hover/icon:scale-110 transition-transform" />
                            <span className="text-[8px] uppercase">In</span>
                        </a>
                        <a href="mailto:mohanarasu98@gmail.com" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-green-400 transition-colors group/icon">
                            <Mail size={18} className="group-hover/icon:scale-110 transition-transform" />
                            <span className="text-[8px] uppercase">Mail</span>
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
