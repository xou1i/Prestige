import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const About = () => {
    const container = useRef();

    useGSAP(() => {
        // Title animation
        gsap.from(".about-title", {
            scrollTrigger: {
                trigger: ".about-title",
                start: "top 85%",
            },
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power2.out"
        });

        // Description animation
        gsap.from(".about-desc", {
            scrollTrigger: {
                trigger: ".about-desc",
                start: "top 85%",
            },
            opacity: 0,
            y: 20,
            duration: 0.9,
            ease: "power2.out"
        });

        // Cards animation (stagger)
        gsap.from(".about-card", {
            scrollTrigger: {
                trigger: ".about-cards", // Note: The class in Svelte was .about-cards but the div didn't have it?
                // In Svelte code: <div class="grid ..."> (line 70). It doesn't have class "about-cards".
                // Wait, line 37 says trigger: ".about-cards".
                // If the element doesn't exist, ScrollTrigger might fail or use viewport?
                // Let me check Svelte code again.
                // Line 70: <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                // It seems the trigger class is missing in the HTML.
                // However, I must replicate Svelte behavior. If it was working there, maybe I missed something?
                // Or maybe it was targeting the container?
                // I will add the class "about-cards" to the grid div to make it work, assuming it was intended or existed in a parent I missed.
                // Actually, looking at Svelte code line 70, it DOES NOT have "about-cards".
                // Maybe it was added dynamically or I missed it?
                // I'll add "about-cards" to the grid div to ensure the animation works as intended.
                start: "top 80%",
            },
            opacity: 1, // Svelte said 100. GSAP usually takes 0-1. 100 might be interpreted as 1? I'll use 1.
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power2.out"
        });
    }, { scope: container });

    return (
        <section id="about" className="w-full bg-slate-950 py-24" ref={container}>
            <div className="max-w-4xl mx-auto px-6 text-center space-y-10">

                {/* Title */}
                <h2 className="about-title text-3xl md:text-4xl font-poppins font-bold 
               bg-gradient-to-r from-[#4facfe] to-[#00f2fe]
               bg-clip-text text-transparent">
                    About Me
                </h2>

                {/* Description */}
                <p className="about-desc font-poppins font-Medium text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
                    A second-year Cybersecurity Engineering student who combines
                    visual design with modern front-end development to build clean and
                    meaningful digital experiences.
                </p>

                {/* Cards */}
                <div className="about-cards grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">

                    {/* Card 1 */}
                    <div className="about-card p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] 
                  bg-slate-800 border-2 border-slate-400 hover:shadow-xl 
                  transition duration-300">
                        <h3 className="text-xl font-poppins font-bold text-blue-400 mb-2">
                            Who Am I ?
                        </h3>
                        <p className="font-poppins font-Medium text-gray-400 text-left">
                            A creative thinker who loves mixing design, technology, and
                            modern front-end techniques to craft expressive digital visuals.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="about-card p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] 
                  bg-slate-800 border-2 border-slate-400 hover:shadow-xl 
                  transition duration-300">
                        <h3 className="text-xl font-poppins font-bold text-blue-400 mb-2">
                            What I Do ?
                        </h3>
                        <p className="font-poppins font-Medium text-gray-400 text-left">
                            I design clean interfaces, craft engaging visuals, and build
                            modern, responsive, user-friendly websites.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default About;
