import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

export default function Navbar() {
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [showResume, setShowResume] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    const resumeUrl = "/RESUME_MENDEVIL.pdf";

    const navItems = [
        { label: "About", href: "#about" },
        // { label: "Experience", href: "#experience" },
        { label: "Skills", href: "#skills" },
        { label: "Achievements", href: "#achievements" },
        { label: "Education", href: "#education" },
        { label: "Gallery", href: "#gallery" },
    ];

    useEffect(() => {
        document.body.style.overflow = showResume ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [showResume]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                setVisible(true);
            } else if (currentScrollY > lastScrollY) {
                setVisible(false);
            } else {
                setVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setShowResume(false);
                setMobileMenu(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileMenu(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () =>
            window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <>
            <nav
                className={`fixed left-0 top-0 z-50 w-full transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"
                    }`}
            >
                <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
                    <div className="rounded-full border border-pink-100 bg-white/80 shadow-xl shadow-pink-200/20 backdrop-blur-xl">
                        <div className="flex h-16 items-center justify-between px-5">
                            {/* Logo */}
                            <a
                                href="#home"
                                className="flex items-center gap-3"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 font-bold text-white">
                                    R
                                </div>

                                <div>
                                    <p className="text-lg font-bold text-pink-600">
                                        Renette.
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Sales Coordinator
                                    </p>
                                </div>
                            </a>

                            {/* Desktop Menu */}
                            <div className="hidden items-center gap-8 md:flex">
                                {navItems.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="group relative text-sm font-medium text-gray-600 transition hover:text-pink-500"
                                    >
                                        {item.label}

                                        <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-pink-500 transition-all duration-300 group-hover:w-full" />
                                    </a>
                                ))}

                                <button
                                    onClick={() => setShowResume(true)}
                                    className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
                                >
                                    Resume
                                </button>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() =>
                                    setMobileMenu(!mobileMenu)
                                }
                                className="rounded-lg p-2 md:hidden"
                            >
                                {mobileMenu ? (
                                    <X size={24} />
                                ) : (
                                    <Menu size={24} />
                                )}
                            </button>
                        </div>

                        {/* Mobile Menu */}
                        <AnimatePresence>
                            {mobileMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: -15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute left-0 right-0 top-full mt-3 rounded-3xl border border-pink-100 bg-white shadow-2xl md:hidden"
                                >
                                    <div className="flex flex-col p-4">
                                        {navItems.map((item) => (
                                            <a
                                                key={item.label}
                                                href={item.href}
                                                onClick={() =>
                                                    setMobileMenu(
                                                        false
                                                    )
                                                }
                                                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-pink-50 hover:text-pink-500"
                                            >
                                                {item.label}
                                            </a>
                                        ))}

                                        <button
                                            onClick={() => {
                                                setShowResume(true);
                                                setMobileMenu(
                                                    false
                                                );
                                            }}
                                            className="mt-3 w-full rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 py-3 font-semibold text-white"
                                        >
                                            Resume
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </nav>

            {/* Resume Modal */}
            <AnimatePresence>
                {showResume && (
                    <motion.div
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowResume(false)}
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
                            onClick={(e) =>
                                e.stopPropagation()
                            }
                            className="relative flex h-[95vh] w-full max-w-5xl flex-col rounded-2xl bg-white p-3 sm:h-[90vh] sm:rounded-3xl sm:p-4"
                        >
                            <button
                                onClick={() =>
                                    setShowResume(false)
                                }
                                className="absolute right-3 top-3 z-20 rounded-full bg-white p-2 shadow-lg transition hover:scale-110"
                            >
                                <X size={20} />
                            </button>

                            <iframe
                                src={resumeUrl}
                                title="Resume Preview"
                                className="h-full w-full flex-1 rounded-xl border border-pink-100"
                            />

                            <a
                                href={resumeUrl}
                                download
                                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:opacity-90"
                            >
                                <Download size={18} />
                                Download Resume
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}