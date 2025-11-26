'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceProps {
    onComplete: () => void;
}

const bootLines = [
    "BIOS Date 01/01/2025 12:00:00 Ver: 1.0.0",
    "CPU: Quantum Core i9-9900K @ 5.00GHz",
    "Memory Test: 65536K OK",
    "Detecting Primary Master ... Quantum Drive 1TB",
    "Detecting Primary Slave ... None",
    "Loading Kernel ...",
    "Initializing Graphics ...",
    "Loading User Profile ...",
    "System Ready."
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
    const [lines, setLines] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < bootLines.length) {
            const timeout = setTimeout(() => {
                setLines(prev => [...prev, bootLines[currentIndex]]);
                setCurrentIndex(prev => prev + 1);
            }, Math.random() * 300 + 100); // Random delay between 100-400ms

            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(onComplete, 800); // Wait a bit after last line
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, onComplete]);

    return (
        <div className="min-h-screen bg-black text-green-500 font-mono p-8 flex flex-col justify-start items-start text-sm md:text-base">
            {lines.map((line, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.1 }}
                >
                    {line}
                </motion.div>
            ))}
            <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-3 h-5 bg-green-500 mt-1"
            />
        </div>
    );
}
