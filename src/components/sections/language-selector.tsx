"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe } from "lucide-react";

const languages = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "es", label: "ES" }
];

export default function LanguageSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeLang, setActiveLang] = useState("en");

    return (
        <div className="fixed top-6 right-6 z-[60] hidden md:block">
            <motion.div
                className="relative"
                onHoverStart={() => setIsOpen(true)}
                onHoverEnd={() => setIsOpen(false)}
            >
                <button
                    className="flex items-center gap-2 text-white/80 hover:text-[#FF4D00] transition-colors uppercase tracking-widest font-display text-lg"
                >
                    <Globe size={20} />
                    <span>{activeLang}</span>
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full right-0 mt-2 bg-[#0a0a0a] border border-white/10 p-2 flex flex-col gap-1 min-w-[80px]"
                        >
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => setActiveLang(lang.code)}
                                    className={`text-left px-3 py-1 text-sm uppercase tracking-wider transition-colors hover:text-[#FFD700] ${activeLang === lang.code ? "text-[#FF4D00]" : "text-white/60"
                                        }`}
                                >
                                    {lang.label}
                                </button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
