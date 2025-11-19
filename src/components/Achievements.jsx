import React from 'react';

const Achievements = () => {
    return (
        <section className="mb-16">
            <h3 className="text-3xl font-black mb-8 uppercase border-l-8 border-neo-pink pl-4">Achievements</h3>

            <div className="neo-card bg-white h-full hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
                <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                        <span className="text-2xl">🏆</span>
                        <div>
                            <h4 className="text-lg font-bold">1st Runner-Up in Agglomeration 1.0</h4>
                            <p className="text-sm text-gray-600 font-mono">IIT ISM Hackathon</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-4">
                        <span className="text-2xl">🚀</span>
                        <div>
                            <h4 className="text-lg font-bold">AIR 315 in ICPC Prelims</h4>
                            <p className="text-sm text-gray-600 font-mono">Competitive Programming</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-4">
                        <span className="text-2xl">👨‍🏫</span>
                        <div>
                            <h4 className="text-lg font-bold">Mentored 30+ juniors at CodeIsm</h4>
                            <p className="text-sm text-gray-600 font-mono">College Coding Club</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default Achievements;
