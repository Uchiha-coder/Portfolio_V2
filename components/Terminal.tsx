'use client';

import React, { useState, useEffect, useRef } from 'react';
import { processCommand, CommandResponse } from '@/utils/commands';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';

type HistoryItem = {
    id: string;
    command: string;
    response: CommandResponse;
};

export default function Terminal() {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Focus input on click
    const handleContainerClick = () => {
        inputRef.current?.focus();
    };

    // Scroll to bottom on history change
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [history]);

    // Initial welcome message
    useEffect(() => {
        setHistory([
            {
                id: 'welcome',
                command: 'welcome',
                response: {
                    type: 'component',
                    content: (
                        <div className="mb-4 space-y-2">
                            <div className="flex items-center gap-2 text-green-500">
                                <span className="text-blue-500">mohan@portfolio</span>
                                <span className="text-gray-400">:</span>
                                <span className="text-blue-400">~</span>
                                <span className="text-gray-400">$</span>
                                <span>welcome</span>
                            </div>
                            <p className="text-gray-100 font-bold">
                                Hi, I&apos;m <span className="text-green-400">Mohan Kumar K</span>, An AI Software Engineer.
                            </p>
                            <p className="text-gray-300">
                                Welcome to my interactive portfolio terminal!
                            </p>
                            <p className="text-gray-400">
                                Type <span className="text-green-400 font-bold">help</span> to see available commands.
                            </p>
                        </div>
                    ),
                },
            },
        ]);
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            if (!input.trim()) return;

            const response = processCommand(input);

            if (response.type === 'clear') {
                setHistory([]);
            } else {
                setHistory((prev) => [
                    ...prev,
                    {
                        id: Math.random().toString(36).substring(7),
                        command: input,
                        response,
                    },
                ]);
            }

            setInput('');
            setHistoryIndex(-1);
        } else if (e.key === 'ArrowUp') {
            const commands = history.map(h => h.command).filter(c => c !== 'welcome');
            if (commands.length > 0) {
                e.preventDefault();
                const newIndex = historyIndex + 1;
                if (newIndex < commands.length) {
                    setHistoryIndex(newIndex);
                    setInput(commands[commands.length - 1 - newIndex]);
                }
            }
        } else if (e.key === 'ArrowDown') {
            const commands = history.map(h => h.command).filter(c => c !== 'welcome');
            if (commands.length > 0 && historyIndex >= 0) {
                e.preventDefault();
                if (historyIndex > 0) {
                    const newIndex = historyIndex - 1;
                    setHistoryIndex(newIndex);
                    setInput(commands[commands.length - 1 - newIndex]);
                } else {
                    setHistoryIndex(-1);
                    setInput('');
                }
            }
        } else if (e.key === 'PageUp') {
            e.preventDefault();
            if (containerRef.current) {
                containerRef.current.scrollBy({ top: -200, behavior: 'smooth' });
            }
        } else if (e.key === 'PageDown') {
            e.preventDefault();
            if (containerRef.current) {
                containerRef.current.scrollBy({ top: 200, behavior: 'smooth' });
            }
        }
    };

    return (
        <div
            className="h-full flex flex-col font-mono text-sm md:text-base overflow-hidden bg-black relative"
            onClick={handleContainerClick}
        >
            {/* Terminal Navbar */}
            <div className="flex items-center gap-4 px-6 py-3 border-b border-green-900/30 text-xs text-gray-500 uppercase tracking-wider select-none overflow-x-auto scrollbar-hide">
                {['help', 'about', 'projects', 'skills', 'experience', 'contact', 'education', 'certifications', 'leadership', 'sudo', 'clear'].map((cmd) => (
                    <span key={cmd} className="hover:text-green-400 cursor-pointer transition-colors whitespace-nowrap">
                        {cmd}
                    </span>
                ))}
            </div>

            <div
                ref={containerRef}
                className="flex-1 overflow-y-auto p-6 scrollbar-hide"
            >
                <div className="max-w-4xl">
                    {/* Output History */}
                    <div className="space-y-4">
                        {history.map((item) => (
                            <div key={item.id} className="space-y-2">
                                {item.command !== 'welcome' && (
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <span className="text-blue-500">mohan@portfolio</span>
                                        <span className="text-gray-400">:</span>
                                        <span className="text-blue-400">~</span>
                                        <span className="text-gray-400">$</span>
                                        <span className="text-gray-300">{item.command}</span>
                                    </div>
                                )}

                                <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="text-gray-200"
                                >
                                    {item.response.content}
                                </motion.div>
                            </div>
                        ))}
                    </div>

                    {/* Input Line */}
                    <div className="mt-4 flex items-center gap-2">
                        <span className="text-blue-500">mohan@portfolio</span>
                        <span className="text-gray-400">:</span>
                        <span className="text-blue-400">~</span>
                        <span className="text-gray-400">$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="flex-1 bg-transparent border-none outline-none text-gray-100 placeholder-gray-600"
                            autoFocus
                            spellCheck={false}
                            autoComplete="off"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
