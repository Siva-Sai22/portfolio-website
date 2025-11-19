import React from 'react';

const Education = () => {
    return (
        <section className="h-full flex flex-col">
            <h3 className="text-3xl font-black mb-8 uppercase border-l-8 border-neo-pink pl-4">Education</h3>
            <div className="neo-card flex-grow hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 flex flex-col">
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-6 gap-4">
                    <h4 className="text-2xl font-bold leading-tight">Indian Institute of Technology (IIT ISM), Dhanbad</h4>
                    <span className="bg-neo-black text-white px-3 py-2 font-mono text-sm font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] whitespace-nowrap shrink-0">
                        Oct 2022 - May 2026
                    </span>
                </div>

                <div className="mb-6">
                    <p className="text-xl font-bold mb-2">B.Tech in Computer Science and Engineering</p>
                    <p className="font-mono text-lg">GPA: <span className="bg-neo-yellow px-2 border-2 border-black">9.18 / 10.00</span></p>
                </div>

                <div className="mt-auto pt-6 border-t-4 border-black border-dashed">
                    <h5 className="font-black text-lg mb-3 uppercase bg-neo-cyan inline-block px-2 border-2 border-black">Relevant Coursework</h5>
                    <div className="flex flex-wrap gap-2">
                        {['Data Structures & Algorithms', 'OOPs', 'DBMS', 'Operating Systems', 'Compiler Design', 'Computer Networks'].map((course) => (
                            <span key={course} className="text-sm font-bold border border-black px-2 py-1 bg-gray-100 hover:bg-neo-pink hover:text-white transition-colors">
                                {course}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
