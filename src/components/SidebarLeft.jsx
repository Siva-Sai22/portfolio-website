import React from 'react';

const SidebarLeft = () => {
    const navItems = [
        { label: 'Hero', id: 'hero' },
        { label: 'Education', id: 'education' },
        { label: 'Experience', id: 'experience' },
        { label: 'Projects', id: 'projects' },
        { label: 'Skills', id: 'skills' },
        { label: 'Achievements', id: 'achievements' },
    ];

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="hidden lg:block sticky top-8 h-fit w-full max-w-xs">
            <div className="neo-card bg-white border-4 border-black p-4">
                <h3 className="font-black text-xl mb-4 uppercase border-b-4 border-black pb-2">Navigation</h3>
                <ul className="space-y-2 font-mono font-bold">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => scrollToSection(item.id)}
                                className="w-full text-left hover:bg-neo-yellow hover:pl-2 transition-all duration-200 border-l-4 border-transparent hover:border-black p-1"
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-8 neo-card bg-neo-cyan border-4 border-black p-4 rotate-1">
                <p className="font-black text-lg">"Code is poetry written in binary."</p>
            </div>
        </div>
    );
};

export default SidebarLeft;
