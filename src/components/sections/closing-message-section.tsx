"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ClosingMessageSection = () => {
    return (
        <section className="relative py-24 md:py-32 overflow-hidden">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-4xl mx-auto space-y-6"
                >
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
                        <span className="text-foreground">It was a crazy adventure,</span>{" "}
                        <span className="text-gradient">thank you for making me live it!</span>
                    </h2>

                    <p className="font-display text-2xl md:text-3xl text-muted-foreground">
                        Cheers,{" "}
                        <span className="text-accent">Julien</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ClosingMessageSection;
