import React from 'react';

const Skills = () => {
    return (
        <section className="mb-16">
            <h3 className="text-3xl font-black mb-8 uppercase border-l-8 border-black pl-4">Technical Skills</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="neo-card bg-neo-cyan">
                    <h4 className="text-xl font-black mb-4 border-b-2 border-black pb-2">Languages & Frameworks</h4>
                    <div className="space-y-4">
                        <div>
                            <p className="font-bold mb-2">Languages:</p>
                            <p className="font-mono text-sm">C, C++, Java, JavaScript, TypeScript, Rust</p>
                        </div>
                        <div>
                            <p className="font-bold mb-2">Frameworks & Tools:</p>
                            <p className="font-mono text-sm">React, Next.js, Node.js, Express, PostgreSQL, Prisma</p>
                        </div>
                    </div>
                </div>

                <div className="neo-card bg-neo-pink text-white">
                    <h4 className="text-xl font-black mb-4 border-b-2 border-black pb-2 text-black">Competitive Programming</h4>
                    <div className="space-y-2 font-mono font-bold text-black">
                        <div className="flex justify-between items-center bg-white p-2 border-2 border-black">
                            <span>Problems Solved</span>
                            <span className="bg-neo-yellow px-2 border border-black">800+</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-2 border-2 border-black">
                            <span>Codeforces</span>
                            <span className="text-blue-600">Expert</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-2 border-2 border-black">
                            <span>CodeChef</span>
                            <span className="text-purple-600">4 Star</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-2 border-2 border-black">
                            <span>LeetCode</span>
                            <span className="text-orange-600">Knight</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
