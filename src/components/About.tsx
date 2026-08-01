import { motion } from "framer-motion";
import {
    Award,
    BriefcaseBusiness,
    Camera,
    CheckCircle2,
    GraduationCap,
} from "lucide-react";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const About = () => {
    return (
        <section
            id="about"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="About Me"
                subtitle="A little bit about me and my journey."
            />

            <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12">
                {/* LEFT */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="card"
                >
                    <h3 className="mb-4 text-2xl font-bold text-gray-800 sm:text-3xl">
                        Who I Am
                    </h3>

                    <p className="text-base leading-7 text-gray-600 sm:leading-8">
                        {portfolio.about.description}
                    </p>

                    <div className="mt-8">
                        <h4 className="mb-4 text-lg font-semibold text-pink-500">
                            Core Strengths
                        </h4>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {portfolio.about.highlights.map((skill) => (
                                <div
                                    key={skill}
                                    className="flex items-center gap-3 rounded-xl bg-pink-50 p-3"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="flex-shrink-0 text-pink-500"
                                    />

                                    <span className="text-sm text-gray-700 sm:text-base">
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* RIGHT */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6"
                >
                    <div className="card text-center">
                        <Award
                            size={42}
                            className="mx-auto mb-4 text-pink-500"
                        />

                        <h4 className="text-lg font-semibold">
                            Cum Laude
                        </h4>

                        <p className="mt-2 text-sm text-gray-500">
                            Graduated with honors.
                        </p>
                    </div>

                    <div className="card text-center">
                        <BriefcaseBusiness
                            size={42}
                            className="mx-auto mb-4 text-pink-500"
                        />

                        <h4 className="text-lg font-semibold">
                            Sales Coordinator
                        </h4>

                        <p className="mt-2 text-sm text-gray-500">
                            Mövenpick Cebu
                        </p>
                    </div>

                    <div className="card text-center">
                        <GraduationCap
                            size={42}
                            className="mx-auto mb-4 text-pink-500"
                        />

                        <h4 className="text-lg font-semibold">
                            Hospitality Graduate
                        </h4>

                        <p className="mt-2 text-sm text-gray-500">
                            BS Hospitality Management
                        </p>
                    </div>

                    <div className="card text-center">
                        <Camera
                            size={42}
                            className="mx-auto mb-4 text-pink-500"
                        />

                        <h4 className="text-lg font-semibold">
                            Photographer
                        </h4>

                        <p className="mt-2 text-sm text-gray-500">
                            Creative Storyteller
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;