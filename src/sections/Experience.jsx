import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const Experience = () => {
    const container = useRef();

    useGSAP(() => {
        // Fade for the whole section
        gsap.from(".exp-wrapper", {
            opacity: 0,
            duration: 1.2,
            ease: "power2.out",
        });

        // Fade + tiny slide for each card
        gsap.from(".exp-item", {
            opacity: 1, // Svelte said 100
            y: 8,            // VERY slight slide
            duration: 5.0,
            delay: 0.3,
            ease: "power2.out",
            stagger: 0.12,   // items appear one-by-one smoothly
        });
    }, { scope: container });

    return (
        <section id="Experience" className="exp-wrapper w-full bg-slate-950 py-24" ref={container}>
            <div className="max-w-5xl mx-auto px-6 space-y-10">

                {/* Title */}
                <div className="text-center space-y-4">
                    <h2
                        className="text-3xl md:text-4xl font-poppins font-bold  
             bg-gradient-to-r from-[#4facfe] to-[#00f2fe]
             bg-clip-text text-transparent"
                    >
                        Experience
                    </h2>

                    <p className="font-poppins font-Medium text-gray-400 text-lg">
                        A quick look at my design and programming journey.
                    </p>
                </div>

                {/* Cards Wrapper */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Design Experience Card */}
                    <div className="exp-item rounded-3xl border-2 border-[#FFB74D] bg-slate-800 
             p-6 md:p-8 
             shadow-[0_8px_25px_rgba(0,0,0,0.3)]
             transition-all duration-300 
             hover:shadow-[0_12px_35px_rgba(0,0,0,0.25)]
             hover:-translate-y-1">

                        <div className="space-y-5">

                            <h3 className="font-poppins font-semibold text-xl md:text-2xl text-[#FFB74D]">
                                Design Experience
                            </h3>

                            <p className="font-poppins font-Medium text-gray-400 text-sm md:text-base leading-relaxed">
                                Focusing on branding, social media visuals, and digital content for different clients.
                            </p>

                            {/* Item 1 */}
                            <div className="space-y-1">
                                <p className="font-poppins font-semibold text-blue-400">
                                    Freelance Designer <span className="font-poppins font-light text-gray-500 text-xs">(2025 – Present)</span>
                                </p>
                                <p className="font-poppins font-Medium text-gray-400">Brand identities, social posts, and custom visuals for clients.</p>
                            </div>

                            {/* Item 2 */}
                            <div className="space-y-1">
                                <p className="font-poppins font-semibold text-blue-400">
                                    Mamame Co. <span className="font-poppins font-light text-gray-500 text-xs">(Jul 2025 – Oct 2025)</span>
                                </p>
                                <p className="font-poppins font-Medium text-gray-400">Social Media Designs, UI Designs.</p>
                            </div>

                        </div>

                    </div>

                    {/* Programming Experience Card */}
                    <div className="exp-item rounded-3xl border-2 border-blue-400 bg-slate-800 
             p-6 md:p-8 
             shadow-[0_8px_25px_rgba(0,0,0,0.3)]
             transition-all duration-300 
             hover:shadow-[0_12px_35px_rgba(0,0,0,0.25)]
             hover:-translate-y-1">

                        <div className="space-y-5">

                            <h3 className="font-poppins font-semibold text-xl md:text-2xl text-blue-400">
                                Programming Journey
                            </h3>

                            <p className="font-poppins font-Medium text-gray-400 text-sm md:text-base leading-relaxed">
                                Learning to build clean user interfaces while studying Cybersecurity Engineering.
                            </p>

                            {/* Item 1 */}
                            <div className="space-y-1">
                                <p className="font-poppins font-semibold text-blue-400">Core Stack</p>
                                <p className="font-poppins font-Medium text-gray-400">HTML, Tailwind CSS, JavaScript basics, and Svelte components.</p>
                            </div>

                            {/* Item 2 */}
                            <div className="space-y-1">
                                <p className="font-poppins font-semibold text-blue-400">Projects</p>
                                <p className="font-poppins font-Medium text-gray-400">Todo App, Calculator, and Prestige portfolio.</p>
                            </div>

                            {/* Item 3 */}
                            <div className="space-y-1">
                                <p className="font-poppins font-semibold text-blue-400">Education</p>
                                <p className="font-poppins font-Medium text-gray-400">Cybersecurity Engineering (Sophomore) at Ashur University.</p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Experience;
