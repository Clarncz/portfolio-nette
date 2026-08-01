import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";

import SectionTitle from "./SectionTitle";
import { portfolio } from "../data/portfolio";

type ContactItem = {
    icon: LucideIcon | IconType;
    title: string;
    value: string;
    href: string | null;
    iconBg: string;
};

const Contact = () => {
    const contactItems: ContactItem[] = [
        {
            icon: Mail,
            title: "Email",
            value: portfolio.contact.email,
            href: `mailto:${portfolio.contact.email}`,
            iconBg: "bg-pink-500",
        },
        {
            icon: FaInstagram,
            title: "Instagram",
            value: "its.rhenee",
            href: portfolio.contact.instagram,
            iconBg: "bg-fuchsia-500",
        },
        {
            icon: FaLinkedin,
            title: "LinkedIn",
            value: "Renette Mendevil | LinkedIn",
            href: portfolio.contact.linkedin,
            iconBg: "bg-blue-600",
        },
    ];

    return (
        <section
            id="contact"
            className="section py-16 sm:py-20 lg:py-24"
        >
            <SectionTitle
                title="Contact"
                subtitle="Let's create something meaningful together."
            />

            <p className="mx-auto mt-6 max-w-2xl px-4 text-center text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                {portfolio.contact.message}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
                {contactItems.map((item, index) => {
                    const Icon = item.icon;

                    const content = (
                        <>
                            {/* Icon */}
                            <div
                                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md sm:h-14 sm:w-14 sm:rounded-2xl ${item.iconBg}`}
                            >
                                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                            </div>

                            {/* Title */}
                            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                                {item.title}
                            </p>

                            {/* Value */}
                            <p className="mt-2 break-words text-center text-sm font-semibold text-gray-800 sm:text-base">
                                {item.value}
                            </p>
                        </>
                    );

                    const sharedClasses =
                        "group flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-pink-100 bg-white p-6 text-center shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl sm:min-h-[260px] sm:rounded-3xl sm:p-8";

                    return (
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
                                delay: index * 0.1,
                            }}
                            viewport={{ once: true }}
                        >
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target={
                                        item.title !== "Email"
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel={
                                        item.title !== "Email"
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    className={sharedClasses}
                                >
                                    {content}
                                </a>
                            ) : (
                                <div className={sharedClasses}>
                                    {content}
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

export default Contact;