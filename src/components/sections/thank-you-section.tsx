"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AnimatedText = ({ names, startDelay = 0 }: { names: string[], startDelay?: number }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                setIndex(prev => (prev + 1) % names.length);
            }, 3000);
            return () => clearInterval(interval);
        }, startDelay);
        return () => clearTimeout(timer);
    }, [names, startDelay]);

    return (
        <span className="relative inline-block min-w-[180px] h-[1.2em] overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.span
                    key={names[index]}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 text-gradient whitespace-nowrap"
                >
                    {names[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

export default function ThankYouSection() {
    const nameList1 = ["Loic", "Andy", "Mark", "Sarah", "David"];
    const nameList2 = ["Chronopost", "Thornbridge", "DHL", "FedEx"];

    return (
        <section className="relative py-24 md:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

            <div className="container relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left - Heading */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.9]">
                            <span className="block text-foreground">Thus</span>
                            <span className="block text-gradient">Thank You.</span>
                        </h2>
                    </motion.div>

                    {/* Right - Dynamic Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <p className="text-xl text-muted-foreground">Thanks to you,</p>

                        <div className="font-display text-3xl md:text-4xl space-y-2">
                            <div className="flex items-baseline gap-3">
                                <span className="text-foreground">to</span>
                                <AnimatedText names={nameList1} />
                            </div>
                            <div className="flex items-baseline gap-3">
                                <span className="text-foreground">to</span>
                                <AnimatedText names={nameList2} startDelay={1500} />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Divider */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent my-16 md:my-24"
                />

                {/* Bottom Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto space-y-6"
                >
                    <p className="font-display text-2xl md:text-4xl tracking-tight">
                        <span className="text-gradient">Thanks to the thousands of customers</span>{" "}
                        <span className="text-foreground/80">who have been part of the SB adventure!</span>
                    </p>

                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Thanks to the{" "}
                        <span className="text-accent">SB Family</span>,{" "}
                        <span className="text-accent">our partners</span>, and the{" "}
                        <span className="text-accent">Zx Ventures & AB-InBev</span> team.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
