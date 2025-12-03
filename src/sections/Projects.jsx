import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Projects = () => {
    const container = useRef();

    useGSAP(() => {
        const cards = container.current.querySelectorAll(".project-card");

        cards.forEach((card, index) => {
            gsap.fromTo(
                card,
                { opacity: 0 },   // fade only
                {
                    opacity: 1,
                    duration: 0.3,
                    ease: "power2.out", // Fixed typo "eese" from Svelte code if present. Svelte code had "eese". I'll fix it to "ease".
                    delay: index * 0.2,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        toggleActions: "play none none none"
                    }
                }
            );
        });
    }, { scope: container });

    return (
        <section id="projects" className="w-full bg-slate-950 py-24" ref={container}>
            <div className="max-w-5xl mx-auto px-6 text-center space-y-10">

                {/* Title */}
                <h2
                    className="text-3xl md:text-4xl font-poppins font-bold  
             bg-gradient-to-r from-[#4facfe] to-[#00f2fe]
             bg-clip-text text-transparent"
                >
                    Projects
                </h2>

                {/* Description */}
                <p className="font-poppins font-Medium text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
                    Some of my recent programming and design work.
                </p>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">

                    {/* Project 1 */}
                    <div
                        className="project-card opacity-0 w-full p-6 rounded-2xl 
               shadow-[0_8px_32px_rgba(0,0,0,0.3)]
               bg-slate-800 border-2 border-slate-400 
               hover:shadow-xl hover:-translate-y-2
               transition duration-300 cursor-pointer text-left"
                    >
                        <h3 className="font-poppins font-semibold text-xl text-blue-400 mb-3">Todo App</h3>
                        <p className="font-poppins font-Medium text-gray-400 text-sm leading-relaxed">
                            A modern task management app built using HTML, Tailwind CSS, and JavaScript.
                        </p>
                    </div>

                    {/* Project 2 */}
                    <div
                        className="project-card opacity-0 w-full p-6 rounded-2xl 
               shadow-[0_8px_32px_rgba(0,0,0,0.3)]
               bg-slate-800 border-2 border-slate-400 
               hover:shadow-xl hover:-translate-y-2
               transition duration-300 cursor-pointer text-left"
                    >
                        <h3 className=" font-poppins font-semibold text-xl text-blue-400 mb-3">Calculator</h3>
                        <p className="font-poppins font-Medium text-gray-400 text-sm leading-relaxed">
                            A functional calculator with a clean UI built using HTML, CSS, and JavaScript.
                        </p>
                    </div>

                    {/* Project 3 */}
                    <div
                        className="project-card opacity-0 w-full p-6 rounded-2xl 
               shadow-[0_8px_32px_rgba(0,0,0,0.3)]
               bg-slate-800 border-2 border-slate-400 
               hover:shadow-xl hover:-translate-y-2
               transition duration-300 cursor-pointer text-left"
                    >
                        <h3 className="font-poppins font-semibold text-xl text-blue-400 mb-3">Design Projects</h3>
                        <p className="font-poppins font-Medium text-gray-400 text-sm leading-relaxed">
                            Branding, social media visuals, and UI layouts showcased on my Behance profile.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Projects;
