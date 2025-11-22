import React from 'react';

const Hero = () => {
    return (
        <section className="mb-16 flex flex-col items-start gap-6">
            <div className="neo-card w-full bg-neo-yellow border-4 border-black">
                <h1 className="text-4xl md:text-6xl font-black mb-2 uppercase tracking-tighter">
                    Kollakota Siva Sai
                </h1>
                <h2 className="text-xl md:text-2xl font-bold mb-4 font-mono border-b-4 border-black inline-block pb-1">
                    Software Development Engineer | IIT ISM Dhanbad '26
                </h2>
                <p className="text-lg md:text-xl font-mono font-bold max-w-2xl mb-6 leading-relaxed border-l-4 border-black pl-4">
                    "Architecting high-performance backends and reactive UIs. Fluent in Rust, C++, and the entire JavaScript ecosystem"
                </p>

                <div className="flex flex-wrap gap-4">
                    <a
                        href="https://github.com/Siva-Sai22"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neo-btn bg-white hover:bg-neo-cyan"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://linkedin.com/in/kollakota-siva-sai/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neo-btn bg-white hover:bg-neo-pink"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="mailto:sivasaikollakota@gmail.com"
                        className="neo-btn bg-neo-black text-white hover:bg-gray-800 hover:text-white"
                    >
                        Email Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
