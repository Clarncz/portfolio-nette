import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Images, X } from "lucide-react";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState<{
        image: string;
        title: string;
    } | null>(null);

    useEffect(() => {
        document.body.style.overflow = selectedImage ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedImage]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedImage(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <section
            id="gallery"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="Gallery"
                subtitle="Capturing moments through creativity and passion."
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-3">
                {portfolio.gallery.map((item, index) => (
                    <motion.div
                        key={item.title}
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
                            delay: index * 0.08,
                        }}
                        viewport={{
                            once: true,
                        }}
                        whileHover={{
                            y: -6,
                        }}
                        onClick={() =>
                            setSelectedImage({
                                image: item.image,
                                title: item.title,
                            })
                        }
                        className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-2xl sm:rounded-3xl"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="h-64 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-72 lg:h-80"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 opacity-100 transition duration-300 sm:p-6 sm:opacity-0 sm:group-hover:opacity-100">
                            <Images
                                size={24}
                                className="mb-3 text-white"
                            />

                            <h3 className="text-lg font-bold text-white sm:text-xl">
                                {item.title}
                            </h3>

                            <p className="text-sm text-pink-200">
                                {item.category}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        onClick={() =>
                            setSelectedImage(null)
                        }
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
                            transition={{
                                duration: 0.25,
                            }}
                            className="relative w-full max-w-5xl"
                            onClick={(e) =>
                                e.stopPropagation()
                            }
                        >
                            {/* Close Button */}
                            <button
                                onClick={() =>
                                    setSelectedImage(null)
                                }
                                className="absolute right-3 top-3 z-20 rounded-full bg-white p-2 shadow-lg transition hover:scale-110"
                            >
                                <X size={20} />
                            </button>

                            {/* Image */}
                            <img
                                src={selectedImage.image}
                                alt={selectedImage.title}
                                className="max-h-[70vh] w-full rounded-2xl object-contain shadow-2xl sm:max-h-[85vh]"
                            />

                            {/* Caption */}
                            <div className="mt-4 text-center text-white">
                                <h3 className="text-xl font-bold sm:text-2xl">
                                    {selectedImage.title}
                                </h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;