import { motion } from "framer-motion";
import {
    BadgeCheck,
    Handshake,
    Users,
    Headset,
    CalendarCheck,
    MessageCircle,
    Lightbulb,
    Crown,
    Camera,
    Palette,
    FileSpreadsheet,
} from "lucide-react";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const skillIcons: Record<string, React.ElementType> = {
    "Sales Coordination": Handshake,
    CRM: Users,
    "Customer Service": Headset,
    "Event Coordination": CalendarCheck,
    Communication: MessageCircle,
    "Problem Solving": Lightbulb,
    Leadership: Crown,
    Photography: Camera,
    Canva: Palette,
    "Microsoft Office": FileSpreadsheet,
};

const Skills = () => {
    return (
        <section
            id="skills"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="Skills"
                subtitle="My professional strengths and creative abilities."
            />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mt-10 rounded-2xl border border-pink-100 bg-white p-5 shadow-xl sm:mt-16 sm:rounded-3xl sm:p-8"
            >
                {/* Header */}
                <div className="mb-6 flex items-center gap-3 sm:mb-8">
                    <BadgeCheck
                        size={28}
                        className="text-pink-500 sm:h-8 sm:w-8"
                    />

                    <h3 className="text-xl font-bold text-gray-800 sm:text-2xl">
                        Skills
                    </h3>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                    {portfolio.skills.map((skill, index) => {
                        const Icon =
                            skillIcons[skill] ?? BadgeCheck;

                        return (
                            <motion.div
                                key={skill}
                                initial={{
                                    opacity: 0,
                                    y: 10,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.05,
                                }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -4,
                                }}
                                className="flex items-center gap-3 rounded-xl bg-pink-50 p-4 transition hover:bg-pink-100"
                            >
                                <Icon
                                    size={22}
                                    className="flex-shrink-0 text-pink-500"
                                />

                                <span className="text-sm font-medium text-gray-700 sm:text-base">
                                    {skill}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;