import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import reactLogo from '../assets/logos/react.png';
import svelteLogo from '../assets/logos/svelte.png';
import tailwindLogo from '../assets/logos/tailwind.png';
import htmlLogo from '../assets/logos/html.png';
import cssLogo from '../assets/logos/css-3.png';
import jsLogo from '../assets/logos/javascript.png';
import photoshopLogo from '../assets/logos/photoshop.png';
import illustratorLogo from '../assets/logos/illustrator.png';
import figmaLogo from '../assets/logos/figma.png';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Skills = () => {
    const container = useRef();

    useGSAP(() => {
        // Title
        gsap.from(".skills-title", {
            scrollTrigger: {
                trigger: ".skills-title",
                start: "top 85%",
            },
            opacity: 0,
            y: 20,
            duration: 1,
            ease: "power2.out"
        });

        // Description
        gsap.from(".skills-desc", {
            scrollTrigger: {
                trigger: ".skills-desc",
                start: "top 85%",
            },
            opacity: 0,
            y: 20,
            duration: 1,
            ease: "power2.out"
        });

        // Cards
        gsap.from(".skills-card", {
            scrollTrigger: {
                trigger: ".skills-card",
                start: "top 85%",
            },
            opacity: 1, // Svelte said 100
            y: 0,
            duration: 1.1,
            stagger: 0.2,
            ease: "power2.out"
        });

        // Skill items
        gsap.from(".skill-item", {
            scrollTrigger: {
                trigger: ".skills-card",
                start: "top 85%",
            },
            opacity: 1, // Svelte said 100
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power2.out"
        });
    }, { scope: container });

    return (
        <section id="skills" className="w-full bg-slate-950 py-24" ref={container}>
            <div className="max-w-6xl mx-auto px-6 text-center space-y-10">

                {/* Title */}
                <h2 className="skills-title text-3xl md:text-4xl font-poppins font-bold 
               bg-gradient-to-r from-[#4facfe] to-[#00f2fe]
               bg-clip-text text-transparent">
                    Skills
                </h2>

                {/* Description */}
                <p className="skills-desc font-poppins font-Medium text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
                    Technologies and tools I use to design and build modern, elegant digital experiences.
                </p>

                {/* Skills Groups */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 hover:cursor-pointer">

                    {/* Teck Stack */}
                    <div className="skills-card h-full mx-auto p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] bg-slate-800 border-2 border-slate-400 transition duration-300">
                        <h3 className="text-xl font-poppins font-semibold text-blue-400 mb-4 text-center">
                            Tech Stack
                        </h3>

                        <div className="flex flex-row gap-6 mx-auto py-3.5 justify-center items-center">

                            <img
                                src={reactLogo}
                                alt=""
                                className="w-16 h-16 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(97, 218, 251, 0.5))' }}
                            />

                            <img
                                src={svelteLogo}
                                alt=""
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(255, 62, 0, 0.5))' }}
                            />

                            {/* <img
                                src="src/assets/logos/512px-Vue.js_Logo_2.svg.png"
                                alt=""
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(0, 255, 213, 0.5))' }}
                            /> */}

                            <img
                                src={tailwindLogo}
                                alt="Tailwind CSS"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(56, 189, 248, 0.5))' }}
                            />

                        </div>
                    </div>



                    {/* Programming Skills — LOGO VERSION */}
                    <div className="skills-card h-full mx-auto p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] bg-slate-800 border-2 border-slate-400 transition duration-300">
                        <h3 className="text-xl font-poppins font-semibold text-blue-400 mb-4 text-center">
                            Programming Skills
                        </h3>

                        <div className="flex flex-row gap-6 mx-auto py-3.5 justify-center items-center">

                            <img
                                src={htmlLogo}
                                alt="HTML"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(228, 77, 38, 0.5))' }}
                            />

                            <img
                                src={cssLogo}
                                alt="CSS"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(38, 77, 228, 0.5))' }}
                            />


                            <img
                                src={jsLogo}
                                alt="JavaScript"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(247, 223, 30, 0.5))' }}
                            />

                            {/* <img
                                src="src/assets/logos/c-sharp.png"
                                alt="C#"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(225, 30, 247, 0.5))' }}
                            /> */}



                        </div>
                    </div>



                    {/* Design Skills — LOGO VERSION */}
                    <div className="skills-card h-full mx-auto p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] bg-slate-800 border-2 border-slate-400 transition duration-300">
                        <h3 className="text-xl font-poppins font-semibold text-blue-400 mb-4 text-center">
                            Design Skills
                        </h3>

                        <div className="flex flex-row gap-6 mx-auto py-3.5 justify-center items-center">

                            <img
                                src={photoshopLogo}
                                alt="Photoshop"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(49, 168, 255, 0.5))' }}
                            />

                            <img
                                src={illustratorLogo}
                                alt="Illustrator"
                                className="w-14 h-14 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(255, 154, 0, 0.5))' }}
                            />

                            <img
                                src={figmaLogo}
                                alt="Figma"
                                className="w-12 h-12 object-contain hover:scale-105 transition duration-300 ease-out"
                                style={{ filter: 'drop-shadow(0 0 10px rgba(162, 89, 255, 0.5))' }}
                            />

                        </div>
                    </div>

                </div>



            </div>
        </section>
    );
};

export default Skills;
