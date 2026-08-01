import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const Experience = () => {
    const [selectedExperience, setSelectedExperience] = useState<{
        role: string;
        company: string;
        duration: string;
        images: string[];
    } | null>(null);

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = () => {
        if (!selectedExperience) return;

        setCurrentIndex((prev) =>
            prev === selectedExperience.images.length - 1
                ? 0
                : prev + 1
        );
    };

    const prevImage = () => {
        if (!selectedExperience) return;

        setCurrentIndex((prev) =>
            prev === 0
                ? selectedExperience.images.length - 1
                : prev - 1
        );
    };

    useEffect(() => {
        document.body.style.overflow = selectedExperience ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedExperience]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedExperience) return;

            if (e.key === "Escape") {
                setSelectedExperience(null);
            }

            if (e.key === "ArrowRight") {
                nextImage();
            }

            if (e.key === "ArrowLeft") {
                prevImage();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);
    }, [selectedExperience]);

    return (
        <section
            id="experience"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="Experience"
                subtitle="My professional journey and experiences."
            />

            <div className="relative mx-auto mt-10 max-w-5xl lg:mt-16">
                {/* Timeline */}
                <div className="absolute left-4 top-0 h-full w-px bg-pink-200 md:left-1/2" />

                <div className="space-y-8 sm:space-y-12">
                    {portfolio.experience.map((item, index) => (
                        <motion.div
                            key={item.company}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.1,
                            }}
                            viewport={{ once: true }}
                            className={`relative flex items-start md:items-center md:justify-between ${index % 2 === 0
                                    ? "md:flex-row"
                                    : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-4 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-pink-500 text-white shadow-lg md:left-1/2 md:h-10 md:w-10">
                                <BriefcaseBusiness size={18} />
                            </div>

                            {/* Card */}
                            <div className="ml-12 w-full md:ml-0 md:w-[45%]">
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    onClick={() => {
                                        setSelectedExperience(item);
                                        setCurrentIndex(0);
                                    }}
                                    className="cursor-pointer rounded-2xl border border-pink-100 bg-white p-5 shadow-lg transition hover:shadow-xl sm:p-6"
                                >
                                    <h3 className="text-lg font-bold text-gray-800 sm:text-xl">
                                        {item.role}
                                    </h3>

                                    <div className="mt-3 space-y-2 text-sm text-gray-600 sm:text-base">
                                        <p className="flex items-center gap-2">
                                            <Building2
                                                size={16}
                                                className="text-pink-500"
                                            />
                                            {item.company}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <CalendarDays
                                                size={16}
                                                className="text-pink-500"
                                            />
                                            {item.duration}
                                        </p>
                                    </div>

                                    <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-pink-500 sm:text-sm">
                                        Tap to view photos →
                                    </p>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedExperience && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedExperience(null)}
                    >
                        <motion.div
                            initial={{
                                scale: 0.9,
                                opacity: 0,
                            }}
                            animate={{
                                scale: 1,
                                opacity: 1,
                            }}
                            exit={{
                                scale: 0.9,
                                opacity: 0,
                            }}
                            transition={{ duration: 0.25 }}
                            className="relative w-full max-w-5xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close */}
                            <button
                                onClick={() =>
                                    setSelectedExperience(null)
                                }
                                className="absolute right-3 top-3 z-20 rounded-full bg-white p-2 shadow-lg transition hover:scale-110"
                            >
                                <X size={20} />
                            </button>

                            <div className="relative flex items-center justify-center">
                                {selectedExperience.images.length >
                                    1 && (
                                        <button
                                            onClick={prevImage}
                                            className="absolute left-2 z-10 rounded-full bg-white/90 p-2 shadow-xl transition hover:scale-110 sm:left-4 sm:p-3"
                                        >
                                            <ChevronLeft size={24} />
                                        </button>
                                    )}

                                <motion.img
                                    key={currentIndex}
                                    src={
                                        selectedExperience.images[
                                        currentIndex
                                        ]
                                    }
                                    alt={
                                        selectedExperience.role
                                    }
                                    initial={{
                                        opacity: 0,
                                        scale: 0.95,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                    }}
                                    transition={{
                                        duration: 0.25,
                                    }}
                                    className="max-h-[55vh] w-full rounded-2xl object-contain shadow-2xl sm:max-h-[70vh]"
                                />

                                {selectedExperience.images.length >
                                    1 && (
                                        <button
                                            onClick={nextImage}
                                            className="absolute right-2 z-10 rounded-full bg-white/90 p-2 shadow-xl transition hover:scale-110 sm:right-4 sm:p-3"
                                        >
                                            <ChevronRight size={24} />
                                        </button>
                                    )}
                            </div>

                            {selectedExperience.images.length >
                                1 && (
                                    <div className="mt-4 text-center text-sm text-pink-200">
                                        {currentIndex + 1} /{" "}
                                        {
                                            selectedExperience.images
                                                .length
                                        }
                                    </div>
                                )}

                            {selectedExperience.images.length >
                                1 && (
                                    <div className="mt-3 flex justify-center gap-2">
                                        {selectedExperience.images.map(
                                            (_, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() =>
                                                        setCurrentIndex(
                                                            i
                                                        )
                                                    }
                                                    className={`h-2.5 w-2.5 rounded-full transition ${currentIndex ===
                                                            i
                                                            ? "bg-pink-500"
                                                            : "bg-white/40"
                                                        }`}
                                                />
                                            )
                                        )}
                                    </div>
                                )}

                            <div className="mt-5 text-center text-white">
                                <h3 className="text-xl font-bold sm:text-2xl">
                                    {
                                        selectedExperience.role
                                    }
                                </h3>

                                <p className="mt-1 text-pink-200">
                                    {
                                        selectedExperience.company
                                    }
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Experience;