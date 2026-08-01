import { motion } from "framer-motion";
import {
    GraduationCap,
    School,
    BookOpen,
    Backpack,
    CalendarDays,
} from "lucide-react";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const educationIcons = [
    GraduationCap,
    School,
    BookOpen,
    Backpack,
];

const Education = () => {
    return (
        <section
            id="education"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="Education"
                subtitle="My academic background and certifications."
            />

            <div className="relative mx-auto mt-10 max-w-5xl lg:mt-16">
                {/* Timeline */}
                <div className="absolute left-4 top-0 h-full w-px bg-pink-200 md:left-1/2" />

                <div className="space-y-8 sm:space-y-12">
                    {portfolio.education.map((item, index) => {
                        const Icon =
                            educationIcons[index] ?? GraduationCap;

                        return (
                            <motion.div
                                key={item.school}
                                initial={{
                                    opacity: 0,
                                    y: 40,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                viewport={{ once: true }}
                                className={`relative flex items-start md:items-center ${index % 2 === 0
                                        ? "md:justify-start"
                                        : "md:justify-end"
                                    }`}
                            >
                                {/* Timeline Icon */}
                                <div
                                    className="
                                        absolute
                                        left-4
                                        flex
                                        h-10
                                        w-10
                                        -translate-x-1/2
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-pink-500
                                        text-white
                                        shadow-lg
                                        md:left-1/2
                                        md:h-12
                                        md:w-12
                                    "
                                >
                                    <Icon size={20} />
                                </div>

                                {/* Card */}
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="
                                        ml-12
                                        w-full
                                        rounded-2xl
                                        border
                                        border-pink-100
                                        bg-white
                                        p-5
                                        shadow-lg
                                        transition
                                        hover:shadow-xl
                                        sm:p-6
                                        md:ml-0
                                        md:w-[45%]
                                        lg:p-7
                                    "
                                >
                                    <h3 className="text-lg font-bold text-gray-800 sm:text-xl">
                                        {item.school}
                                    </h3>

                                    <p className="mt-2 text-sm font-semibold text-pink-500 sm:text-base">
                                        {item.degree}
                                    </p>

                                    <p className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                                        <CalendarDays
                                            size={16}
                                            className="text-pink-500"
                                        />
                                        {item.year}
                                    </p>

                                    <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                                        {item.description}
                                    </p>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Education;