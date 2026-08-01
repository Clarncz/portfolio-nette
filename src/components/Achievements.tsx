import { motion } from "framer-motion";
import {
    Trophy,
    GraduationCap,
    Star,
    Award,
    Medal,
    Cake,
} from "lucide-react";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const icons = [
    Trophy,
    GraduationCap,
    Star,
    Award,
    Medal,
    Cake,
];

const Achievements = () => {
    return (
        <section
            id="achievements"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="Achievements"
                subtitle="Milestones and recognitions throughout my journey."
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
                {portfolio.achievements.map((achievement, index) => {
                    const Icon = icons[index] ?? Trophy;

                    return (
                        <motion.div
                            key={achievement.title}
                            initial={{
                                opacity: 0,
                                y: 40,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            viewport={{
                                once: true,
                            }}
                            whileHover={{
                                y: -6,
                            }}
                            className="group rounded-2xl border border-pink-100 bg-white p-5 shadow-lg transition-all hover:shadow-xl sm:rounded-3xl sm:p-7"
                        >
                            {/* Icon */}
                            <div
                                className="
                                    mb-5
                                    flex
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-pink-100
                                    transition
                                    group-hover:bg-pink-500
                                    sm:h-14
                                    sm:w-14
                                    sm:rounded-2xl
                                "
                            >
                                <Icon
                                    size={26}
                                    className="text-pink-500 transition group-hover:text-white sm:h-8 sm:w-8"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-bold text-gray-800 sm:text-xl">
                                {achievement.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                                {achievement.description}
                            </p>

                            {/* Year Badge */}
                            <span
                                className="
                                    mt-5
                                    inline-flex
                                    items-center
                                    rounded-full
                                    bg-pink-50
                                    px-4
                                    py-1.5
                                    text-xs
                                    font-semibold
                                    text-pink-600
                                    sm:text-sm
                                "
                            >
                                {achievement.year}
                            </span>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

export default Achievements;