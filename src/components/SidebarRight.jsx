import React, { useState, useEffect } from 'react';

const SidebarRight = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="hidden lg:block sticky top-8 h-fit w-full max-w-xs">
            <div className="neo-card bg-neo-pink border-4 border-black p-4 mb-8 text-white">
                <h3 className="font-black text-xl mb-2 uppercase border-b-4 border-white pb-2">Status</h3>
                <div className="flex items-center gap-2 font-mono font-bold text-lg">
                    <span className="w-4 h-4 bg-green-400 border-2 border-black rounded-full animate-pulse"></span>
                    <span>Open to Work</span>
                </div>
            </div>

            <div className="neo-card bg-white border-4 border-black p-4 -rotate-1">
                <h3 className="font-black text-xl mb-2 uppercase">Local Time</h3>
                <p className="font-mono font-bold text-2xl bg-neo-black text-neo-yellow p-2 text-center border-2 border-black">
                    {time}
                </p>
            </div>

            <div className="mt-8 neo-card bg-neo-yellow border-4 border-black p-4">
                <h3 className="font-black text-xl mb-2 uppercase">Quick Contact</h3>
                <a
                    href="mailto:sivasaikollakota@gmail.com"
                    className="block w-full text-center bg-black text-white font-mono font-bold py-2 hover:bg-white hover:text-black border-2 border-black transition-colors"
                >
                    Email Me
                </a>
            </div>
        </div>
    );
};

export default SidebarRight;
