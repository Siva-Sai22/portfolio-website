import React from 'react';

const Education = () => {
    return (
        <section className="mb-16">
            <h3 className="text-3xl font-black mb-8 uppercase border-l-8 border-neo-pink pl-4">Education</h3>
            <div className="neo-card hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <h4 className="text-2xl font-bold">Indian Institute of Technology (IIT ISM), Dhanbad</h4>
                    <span className="bg-neo-black text-white px-3 py-1 font-mono text-sm font-bold border-2 border-black shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                        Oct 2022 - May 2026
                    </span>
                </div>
                <p className="text-xl font-bold mb-2">B.Tech in Computer Science and Engineering</p>
                <p className="font-mono text-lg">GPA: <span className="bg-neo-yellow px-2 border-2 border-black">9.18 / 10.00</span></p>
            </div>
        </section>
    );
};

export default Education;
