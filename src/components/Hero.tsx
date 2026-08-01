import { motion } from "framer-motion";
import { FiMail, FiBriefcase  } from "react-icons/fi";


import profile from "../assets/profile-nette.png";
import { portfolio } from "../data/portfolio";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden pt-24 md:pt-0"
        >
            {/* Background */}
            <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-pink-300/30 blur-3xl" />
            <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-fuchsia-300/20 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-rose-300/20 blur-3xl" />

            <div className="section relative z-10 w-full">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* IMAGE - First on mobile */}
                    <motion.div
                        className="order-1 flex justify-center lg:order-2"
                        initial={{ opacity: 0, x: 60 }}
                        animate={{
                            opacity: 1,
                            x: 0,
                            y: [0, -15, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.8, delay: 0.2 },
                            x: { duration: 0.8, delay: 0.2 },
                            y: {
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                        }}
                    >
                        <div className="relative h-[260px] w-[260px] sm:h-[330px] sm:w-[330px] lg:h-[420px] lg:w-[420px]">
                            {/* Glow */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 opacity-40 blur-3xl" />

                            {/* Ring */}
                            <div className="relative h-full w-full rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 p-2 shadow-2xl shadow-pink-300/40">
                                <img
                                    src={profile}
                                    alt="Renette Mendevil"
                                    className="h-full w-full rounded-full object-cover"
                                />
                            </div>

                            {/* Badges */}
                            <div className="absolute right-0 top-5 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-lg sm:px-4 sm:py-2 sm:text-sm lg:-right-6 lg:top-10">
                                📸 Photographer
                            </div>

                            <div className="absolute left-0 bottom-16 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-lg sm:px-4 sm:py-2 sm:text-sm lg:-left-8 lg:bottom-20">
                                💼 Sales Coordinator
                            </div>

                            <div className="absolute right-3 -bottom-3 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-lg sm:px-4 sm:py-2 sm:text-sm lg:-right-2 lg:-bottom-4">
                                💄 Makeup Artist
                            </div>
                        </div>
                    </motion.div>

                    {/* TEXT */}
                    <motion.div
                        className="order-2 text-center lg:order-1 lg:text-left"
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="mb-3 text-base font-medium text-pink-500 sm:text-lg">
                            {portfolio.personal.greeting}
                        </p>

                        <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                                {portfolio.personal.firstName}
                            </span>

                            <br />

                            {portfolio.personal.lastName}
                        </h1>

                        <p className="mx-auto max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8 lg:mx-0">
                            {portfolio.hero.description}
                        </p>

                        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                            <a
                                href="#experience"
                                className="btn-primary flex w-full items-center justify-center gap-2 sm:w-auto"
                            >
                                <FiBriefcase />
                                Experience
                            </a>

                            <a
                                href="#contact"
                                className="btn-secondary flex w-full items-center justify-center gap-2 sm:w-auto"
                            >
                                <FiMail />
                                Let's Talk
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;