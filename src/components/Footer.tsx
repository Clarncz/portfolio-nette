import { ArrowUp, Heart, Mail } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

import { portfolio } from "../data/portfolio";

const Footer = () => {
    const { contact } = portfolio;

    return (
        <footer className="border-t border-pink-100 bg-white">
            <div className="section py-8 sm:py-10">
                <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
                    {/* Logo */}
                    <div>
                        <h3 className="text-xl font-bold sm:text-2xl">
                            <span className="text-pink-500">
                                Renette
                            </span>{" "}
                            Mendevil
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Hospitality • Sales • Creativity
                        </p>
                    </div>

                    {/* Socials */}
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                        <a
                            href={contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-pink-50 text-pink-500 transition-all hover:-translate-y-1 hover:bg-pink-500 hover:text-white"
                        >
                            <FaLinkedin size={20} />
                        </a>

                        <a
                            href={contact.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-pink-50 text-pink-500 transition-all hover:-translate-y-1 hover:bg-pink-500 hover:text-white"
                        >
                            <FaInstagram size={20} />
                        </a>

                        <a
                            href={`mailto:${contact.email}`}
                            aria-label="Email"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-pink-50 text-pink-500 transition-all hover:-translate-y-1 hover:bg-pink-500 hover:text-white"
                        >
                            <Mail size={20} />
                        </a>
                    </div>

                    {/* Back to Top */}
                    <a
                        href="#home"
                        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                    >
                        Back to Top
                        <ArrowUp size={16} />
                    </a>
                </div>

                {/* Bottom */}
                <div className="mt-8 border-t border-pink-100 pt-6 text-center text-xs text-gray-500 sm:mt-10 sm:text-sm">
                    Designed &amp; Built with{" "}
                    <Heart
                        size={15}
                        className="inline fill-pink-500 text-pink-500"
                    />{" "}
                    by <span className="font-semibold text-gray-700">Renette Mendevil</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;