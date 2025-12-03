import { useState } from 'react';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [closing, setClosing] = useState(false);

    const toggleMenu = () => {
        if (menuOpen) {
            setClosing(true);
            setTimeout(() => {
                setMenuOpen(false);
                setClosing(false);
            }, 300);
        } else {
            setMenuOpen(true);
        }
    };

    const closeMenu = () => {
        setClosing(true);
        setTimeout(() => {
            setMenuOpen(false);
            setClosing(false);
        }, 300);
    };

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50
                bg-[#075985]/50 backdrop-blur-2xl
                border-b border-white/10
                shadow-[0_8px_32px_rgba(0,0,0,0.05)]">

                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                    {/* Logo */}
                    <a href="#home"
                        style={{ fontFamily: "'Sooner'" }}
                        className="text-3xl font-bold tracking-wider cursor-pointer text-white">
                        Prestige
                    </a>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex items-center space-x-4">
                        <li><a href="#home"
                            className="px-4 py-2 rounded-full border-2 border-blue-400 text-blue-400 font-Medium hover:bg-blue-400 hover:text-black transition-all">Home</a></li>

                        <li><a href="#about"
                            className="px-4 py-2 rounded-full border-2 border-blue-400 text-blue-400 font-Medium hover:bg-blue-400 hover:text-black transition-all">About</a></li>

                        <li><a href="#skills"
                            className="px-4 py-2 rounded-full border-2 border-blue-400 text-blue-400 font-Medium hover:bg-blue-400 hover:text-black transition-all">Skills</a></li>

                        <li><a href="#projects"
                            className="px-4 py-2 rounded-full border-2 border-blue-400 text-blue-400 font-Medium hover:bg-blue-400 hover:text-black transition-all">Projects</a></li>

                        <li><a href="#Experience"
                            className="px-4 py-2 rounded-full border-2 border-blue-400 text-blue-400 font-Medium hover:bg-blue-400 hover:text-black transition-all">Experience</a></li>

                        <li><a href="#contact"
                            className="px-4 py-2 rounded-full border-2 border-blue-400 text-blue-400 font-Medium hover:bg-blue-400 hover:text-black transition-all">Contact</a></li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-3 rounded-lg text-blue-400 hover:text-blue-300 transition"
                        onClick={toggleMenu}
                    >
                        {!menuOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        )}
                    </button>
                </div>
            </nav >

            {/* Mobile Menu */}
            {
                (menuOpen || closing) && (
                    <div
                        className={`md:hidden fixed top-16 left-0 w-full
             bg-[#075985]/90 backdrop-blur-2xl
             shadow-lg border-b border-white/10
             p-6 space-y-4 z-40
             ${menuOpen ? 'animate-menuOpen' : 'animate-menuClose'}`}
                    >
                        {/* Links */}
                        <a href="#home" onClick={closeMenu}
                            className="block text-lg text-blue-400 px-4 py-2 border border-blue-400 rounded-full transition-all duration-300 font-medium hover:bg-blue-400 hover:text-black">Home</a>

                        <a href="#about" onClick={closeMenu}
                            className="block text-lg text-blue-400 px-4 py-2 border border-blue-400 rounded-full transition-all duration-300 font-medium hover:bg-blue-400 hover:text-black">About</a>

                        <a href="#skills" onClick={closeMenu}
                            className="block text-lg text-blue-400 px-4 py-2 border border-blue-400 rounded-full transition-all duration-300 font-medium hover:bg-blue-400 hover:text-black">Skills</a>

                        <a href="#projects" onClick={closeMenu}
                            className="block text-lg text-blue-400 px-4 py-2 border border-blue-400 rounded-full transition-all duration-300 font-medium hover:bg-blue-400 hover:text-black">Projects</a>

                        <a href="#Experience" onClick={closeMenu}
                            className="block text-lg text-blue-400 px-4 py-2 border border-blue-400 rounded-full transition-all duration-300 font-medium hover:bg-blue-400 hover:text-black">Experience</a>

                        <a href="#contact" onClick={closeMenu}
                            className="block text-lg text-blue-400 px-4 py-2 border border-blue-400 rounded-full transition-all duration-300 font-medium hover:bg-blue-400 hover:text-black">Contact</a>
                    </div>
                )
            }
        </>
    );
};

export default Navbar;
