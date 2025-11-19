import React from 'react';

const Experience = () => {
    return (
        <section className="h-full flex flex-col">
            <h3 className="text-3xl font-black mb-8 uppercase border-l-8 border-neo-cyan pl-4">Experience</h3>

            <div className="neo-card relative flex-grow flex flex-col hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
                <div className="absolute -top-4 -right-4 bg-neo-pink border-2 border-black px-4 py-1 font-bold shadow-neo transform rotate-2">
                    Internship
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                        <h4 className="text-2xl font-black">Amazon</h4>
                        <p className="text-lg font-bold text-gray-600">SDE Intern - Hyderabad</p>
                    </div>
                    <span className="mt-2 md:mt-0 font-mono font-bold border-b-2 border-black">
                        May 2025 - July 2025
                    </span>
                </div>

                <ul className="list-disc list-inside space-y-3 font-medium flex-grow">
                    <li className="pl-2">
                        Optimized core address validation API, reducing payload size by <span className="bg-neo-yellow px-1 border border-black font-bold">40%</span>.
                    </li>
                    <li className="pl-2">
                        Built a CI/CD pipeline from scratch, automating rollouts across <span className="font-bold">10+ global regions</span>.
                    </li>
                    <li className="pl-2">
                        Developed customer-facing features for an internal delivery platform.
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default Experience;
