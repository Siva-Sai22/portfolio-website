import React from 'react';

const Projects = () => {
    return (
        <section className="mb-16">
            <h3 className="text-3xl font-black mb-8 uppercase border-l-8 border-neo-yellow pl-4">Projects</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Project 1 */}
                <a
                    href="https://github.com/Siva-Sai22/Redust"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-card flex flex-col h-full hover:bg-neo-black hover:text-white transition-all duration-200 group cursor-pointer block hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                >
                    <h4 className="text-2xl font-black mb-2 group-hover:text-neo-yellow">Redust (Redis Clone)</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs font-bold border border-black px-2 py-1 bg-neo-cyan text-black group-hover:border-white">Rust</span>
                        <span className="text-xs font-bold border border-black px-2 py-1 bg-neo-cyan text-black group-hover:border-white">Tokio</span>
                    </div>
                    <p className="mb-4 flex-grow">
                        A high-performance, async in-memory database implementing Atomic transactions, Pub/Sub, and Master-Slave replication. Used Single Responsibility Principle and Command pattern.
                    </p>
                </a>

                {/* Project 2 */}
                <a
                    href="https://github.com/Siva-Sai22/realtime-chat-app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-card flex flex-col h-full hover:bg-neo-black hover:text-white transition-all duration-200 group cursor-pointer block hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                >
                    <h4 className="text-2xl font-black mb-2 group-hover:text-neo-pink">Real-time Chat App</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs font-bold border border-black px-2 py-1 bg-neo-pink text-black group-hover:border-white">Next.js</span>
                        <span className="text-xs font-bold border border-black px-2 py-1 bg-neo-pink text-black group-hover:border-white">TypeScript</span>
                        <span className="text-xs font-bold border border-black px-2 py-1 bg-neo-pink text-black group-hover:border-white">Prisma</span>
                    </div>
                    <p className="mb-4 flex-grow">
                        Full-stack app with sub-300ms latency using WebSockets. Implemented layered backend architecture and Dependency Inversion Principle.
                    </p>
                </a>
            </div>
        </section>
    );
};

export default Projects;
