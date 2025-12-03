const Footer = () => {
    return (

        <div className="">
            <section >
                <div
                    className="mx-auto mt-10  mx-4 max-w-3xl w-auto
           bg-gray-50 rounded-full 
           
           shadow-xl shadow-[0_3px_10px_rgba(0,0,0,0.12)]
           flex flex-col md:flex-row
           items-center justify-between
           text-center md:text-left
           px-6 md:px-8 py-4 md:py-3
           gap-2 md:gap-0">

                    <p className="text-[#EA8C00] text-sm font-medium
       " style={{ fontFamily: "'Sooner', sans-serif" }}>
                        When Design Meets Code !
                    </p>

                    <p className="text-gray-500 text-sm font-poppins font-Medium">
                        © 2025 Prestige. All rights reserved.
                    </p>

                </div>
            </section>
        </div>
    );
};

export default Footer;
