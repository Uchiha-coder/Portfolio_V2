import React from 'react';

export type CommandResponse = {
    type: 'text' | 'component' | 'clear';
    content?: React.ReactNode;
};

export const commands: Record<string, (args: string[]) => CommandResponse> = {
    help: () => ({
        type: 'component',
        content: (
            <div className="space-y-2 text-gray-300">
                <p>Available commands:</p>
                <ul className="list-none space-y-1 pl-4">
                    <li><span className="text-green-400 font-bold">about</span>    - Who am I?</li>
                    <li><span className="text-green-400 font-bold">projects</span> - View my work</li>
                    <li><span className="text-green-400 font-bold">skills</span>    - Technical capabilities</li>
                    <li><span className="text-green-400 font-bold">experience</span> - Work history</li>
                    <li><span className="text-green-400 font-bold">contact</span>  - Get in touch</li>
                    <li><span className="text-green-400 font-bold">clear</span>    - Clear the terminal</li>
                    <li><span className="text-green-400 font-bold">help</span>     - Show this help message</li>
                </ul>
            </div>
        ),
    }),
    about: () => ({
        type: 'component',
        content: (
            <div className="space-y-4 max-w-2xl">
                <p>
                    I am <span className="text-green-400 font-bold">Mohan Kumar K</span>, An AI Software Engineer architecting the future of intelligence.
                </p>
                <p>
                    With a deep focus on <span className="text-blue-400">Large Language Models</span>, <span className="text-blue-400">Neural Networks</span>, and <span className="text-blue-400">Distributed Systems</span>, I build scalable solutions that bridge the gap between human intent and machine execution.
                </p>
                <p className="text-gray-400">
                    &quot;The code is the law, and I am its executor.&quot;
                </p>
            </div>
        ),
    }),
    projects: () => ({
        type: 'component',
        content: (
            <div className="space-y-4">
                <p>Declassified Projects:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-green-800 p-4 rounded hover:bg-green-900/20 transition-colors group">
                        <h3 className="text-green-400 font-bold group-hover:text-green-300">Project: Docqbot</h3>
                        <p className="text-xs text-gray-500 mb-2">Status: <span className="text-green-500">ONLINE</span></p>
                        <p className="text-sm text-gray-400">Docqbot is a state-of-the-art AI-powered document analysis tool that leverages advanced natural language processing (NLP) techniques to extract key information from unstructured documents. It is designed to help users quickly and efficiently analyze large volumes of documents, identify patterns, and extract insights that can be used to make informed decisions.</p>
                    </div>
                    <div className="border border-green-800 p-4 rounded hover:bg-green-900/20 transition-colors group">
                        <h3 className="text-green-400 font-bold group-hover:text-green-300">Project: PCES</h3>
                        <p className="text-xs text-gray-500 mb-2">Status: <span className="text-green-500">ONLINE</span></p>
                        <p className="text-sm text-gray-400">PCES is a web scrapping tool that scrapes data from the website and stores it in a database.</p>
                    </div>
                    <div className="border border-green-800 p-4 rounded hover:bg-green-900/20 transition-colors group">
                        <h3 className="text-green-400 font-bold group-hover:text-green-300">Project: RE-RUN</h3>
                        <p className="text-xs text-gray-500 mb-2">Status: <span className="text-green-500">ONLINE</span></p>
                        <p className="text-sm text-gray-400">RE-RUN is a web application that allows users to run their web scrapping code in a safe and secure environment.</p>
                    </div>
                </div>
            </div>
        ),
    }),
    skills: () => ({
        type: 'component',
        content: (
            <div className="space-y-2">
                <h3 className="text-green-400 font-bold">Technical Capabilities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h4 className="text-gray-400 mb-1">Languages</h4>
                        <p className="text-gray-300">Python, C, C++, JavaScript, HTML, CSS,</p>
                    </div>
                    <div>
                        <h4 className="text-gray-400 mb-1">AI/ML</h4>
                        <p className="text-gray-300">PyTorch, TensorFlow, LangChain, OpenAI API, Hugging Face</p>
                    </div>
                    <div>
                        <h4 className="text-gray-400 mb-1">Web</h4>
                        <p className="text-gray-300">React, TailwindCSS, Node.js.</p>
                    </div>
                    <div>
                        <h4 className="text-gray-400 mb-1">Infrastructure</h4>
                        <p className="text-gray-300">Docker, Kubernetes, AWS, GCP, Vercel</p>
                    </div>
                    <div>
                        <h4 className="text-gray-400 mb-1">Security</h4>
                        <p className="text-gray-300">Ethical Hacking, Penetration Testing, Cryptography, Network Security</p>
                    </div>
                </div>
            </div>
        ),
    }),
    experience: () => ({
        type: 'component',
        content: (
            <div className="space-y-4">
                <div className="border-l-2 border-green-500 pl-4">
                    <h3 className="text-white font-bold">AI Software Engineer @ BIZZ Solutions</h3>
                    <p className="text-xs text-gray-500">2024 - Present</p>
                    <p className="text-gray-300 mt-1">Development of autonomous agents and large language model architectures.</p>
                </div>
                <div className="border-l-2 border-zinc-700 pl-4 hover:border-green-500 transition-colors">
                    <h3 className="text-white font-bold">Python Developer @ AIT Services</h3>
                    <p className="text-xs text-gray-500">2022 - 2024</p>
                    <p className="text-gray-300 mt-1">Developed scalable web application and web scraping tools.</p>
                </div>
                <div className="border-l-2 border-zinc-700 pl-4 hover:border-green-500 transition-colors">
                    <h3 className="text-white font-bold">Forensic Consultant @ CBCID (HQ), Tamil Nadu Police</h3>
                    <p className="text-xs text-gray-500">2022 - 2022</p>
                    <p className="text-gray-300 mt-1">Forensic Analysis of Criminal Cases</p>
                </div>
            </div>
        ),
    }),
    education: () => ({
        type: 'component',
        content: (
            <div className="space-y-4">
                <div>
                    <h3 className="text-white font-bold">B.E. Mechanical Engineering</h3>
                    <p className="text-green-400">Ariyalur Engineering College</p>
                    <p className="text-xs text-gray-500">2015 - 2019</p>
                    <p className="text-gray-300">First Class</p>
                </div>
                <div>
                    <h3 className="text-white font-bold">MBA - HRM</h3>
                    <p className="text-green-400">MRC Arts and Science College</p>
                    <p className="text-xs text-gray-500">2023 - 2025</p>
                    <p className="text-gray-300">First Class</p>
                </div>
            </div>
        ),
    }),
    certifications: () => ({
        type: 'component',
        content: (
            <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>Ethical Hacking</li>
                <li>Cyber Security Analyst</li>
                <li>Capgimini Certified Software Engineer</li>
            </ul>
        ),
    }),
    leadership: () => ({
        type: 'component',
        content: (
            <div className="text-gray-300">
                <p>Led a team of 5 people during a World Record Ethical Hacking event conducted by Wikitecky.</p>
            </div>
        ),
    }),
    contact: () => ({
        type: 'component',
        content: (
            <div className="space-y-4">
                <p>Establish Uplink:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
                    <a href="mailto:mohanarasu98@gmail.com" className="flex items-center gap-3 p-3 border border-zinc-800 rounded hover:border-green-500 hover:bg-green-900/10 transition-all group">
                        <span className="text-green-500 group-hover:text-green-400">✉️</span>
                        <span className="text-gray-300 group-hover:text-white">mohanarasu98@gmail.com</span>
                    </a>
                    <a href="https://github.com/MohanKumar4032" className="flex items-center gap-3 p-3 border border-zinc-800 rounded hover:border-green-500 hover:bg-green-900/10 transition-all group">
                        <span className="text-green-500 group-hover:text-green-400">🐙</span>
                        <span className="text-gray-300 group-hover:text-white">github.com/MohanKumar4032</span>
                    </a>
                    <a href="https://in.linkedin.com/in/mohan-kumar-45838a20a" className="flex items-center gap-3 p-3 border border-zinc-800 rounded hover:border-green-500 hover:bg-green-900/10 transition-all group">
                        <span className="text-green-500 group-hover:text-green-400">💼</span>
                        <span className="text-gray-300 group-hover:text-white">linkedin.com/in/mohan-kumar-45838a20a</span>
                    </a>
                </div>
            </div>
        ),
    }),
    clear: () => ({
        type: 'clear',
    }),
    whoami: () => ({
        type: 'text',
        content: 'guest',
    }),
    sudo: () => ({
        type: 'text',
        content: 'Permission denied: User is not in the sudoers file. This incident will be reported to Lucifer.',
    }),
    'rm -rf': () => ({
        type: 'text',
        content: 'Nice try. System integrity protected by Neural Nexus.',
    }),
    system32: () => ({
        type: 'text',
        content: 'Deleting System32... [██████████] 100% ... Just kidding.',
    }),
    matrix: () => ({
        type: 'text',
        content: 'Follow the white rabbit.',
    }),
};

export const processCommand = (input: string): CommandResponse => {
    const [cmd, ...args] = input.trim().split(' ');
    const command = commands[cmd.toLowerCase()];

    if (command) {
        return command(args);
    }

    return {
        type: 'text',
        content: `Command not found: ${cmd}. Type 'help' for available commands.`,
    };
};
