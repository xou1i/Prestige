import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const Hero = () => {
    const container = useRef();

    useGSAP(() => {
        const tl = gsap.timeline({
            defaults: { duration: 1.0, ease: "power2.out" }
        });

        tl.from(".hero-title", { opacity: 0, y: 20 })
            .from(".hero-subtitle", { opacity: 0, y: 15 }, "-=0.6")
            .from(".hero-tag", { opacity: 0, y: 10 }, "-=0.6")
            .from(".hero-btn", { opacity: 50, y: 15, stagger: 0.15 }, "-=0.5");
    }, { scope: container });

    return (
        <section id="home" className="w-full bg-slate-950 pt-32 pb-24" ref={container}>
            <div className="max-w-3xl mx-auto px-6 text-center space-y-6">

                {/* Title */}
                <h1 className="hero-title text-4xl md:text-5xl font-poppins font-black
            bg-gradient-to-r from-[#4facfe] to-[#00f2fe]
            bg-clip-text text-transparent">
                    Hi, I'm Ghaith
                </h1>

                {/* Subtitle */}
                <h2 className="hero-subtitle font-poppins font-bold text-lg md:text-xl font-semibold text-gray-300 leading-relaxed">
                    Graphic Designer  • UI/UX Designer  • Front-End Developer
                </h2>

                {/* Tagline */}
                <p className="hero-tag text-gray-400 text-xl max-w-2xl mx-auto"
                    style={{ fontFamily: "'Sooner', sans-serif" }}>
                    When Design Meets Code !
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-4 pt-4 hero-buttons">

                    {/* Hire Me */}
                    <a href="#contact"
                        className="hero-btn px-8 py-3 rounded-full font-poppins font-bold text-white 
               bg-gradient-to-r from-[#FFB74D] to-[#FF9800]
               hover:from-[#F9A825] hover:to-[#EF6C00]
               shadow-md hover:shadow-xl 
               transition duration-300">
                        Hire Me
                    </a>

                    {/* Download CV */}
                    <a href="https://drive.google.com/file/d/1c6dcNWXG0SC2TNHtCoshsPW0JZyEk4ft/view?usp=sharing"
                        target="_blank"
                        rel="noreferrer"
                        className="hero-btn px-8 py-3 rounded-full font-poppins font-bold 
               border-2 border-blue-400 text-blue-400
               bg-slate-800
               hover:text-slate-800 
               hover:bg-gradient-to-r hover:from-[#4facfe] hover:to-[#00f2fe]
               shadow-md hover:shadow-xl 
               transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]">
                        Download CV
                    </a>

                </div>

            </div>
        </section>
    );
};

export default Hero;
