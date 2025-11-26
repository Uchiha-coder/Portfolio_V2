'use client';

import React, { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const [time, setTime] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-US', { hour12: false }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-screen bg-black text-green-500 font-mono flex flex-col border-x border-green-900/30 max-w-[1600px] mx-auto shadow-[0_0_50px_rgba(34,197,94,0.1)] overflow-hidden">
            {/* Top Header */}
            <header className="h-14 border-b border-green-900/30 flex items-center justify-between px-6 bg-black z-50">
                <div className="flex flex-col">
                    <h1 className="text-xl font-bold text-green-500 tracking-wider">LUCIFER</h1>
                    <span className="text-xs text-gray-500 uppercase tracking-widest">AI Engineer</span>
                </div>
                <a
                    href="https://github.com/lucifer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-gray-500 hover:text-green-400 transition-colors"
                >
                    <span>System Status: ONLINE</span>
                    <ExternalLink size={12} />
                </a>
            </header>

            {/* Main Content Grid */}
            <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
                {/* CRT Scanline Overlay (Global) */}
                <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

                {children}
            </main>

            {/* Bottom Footer */}
            <footer className="h-10 border-t border-green-900/30 flex items-center justify-between px-6 bg-black text-xs text-gray-600 z-50">
                <div className="flex items-center gap-2">
                    <span className="text-green-500">lucifer@portfolio:~$</span>
                    <span className="animate-pulse">_</span>
                </div>
                <div className="flex items-center gap-6">
                    <span>[Interactive Mode]</span>
                    <span className="text-green-500">{time}</span>
                </div>
            </footer>
        </div>
    );
}
