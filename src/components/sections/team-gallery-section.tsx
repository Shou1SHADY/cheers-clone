"use client";

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';

const teamImages = [
    "https://images.unsplash.com/photo-1559526324-593bc073d938?w=400&q=80",
    "https://images.unsplash.com/photo-1584225064785-c62a8b43d148?w=400&q=80",
    "https://images.unsplash.com/photo-1575037614876-c38a4c44f25f?w=400&q=80",
    "https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=400&q=80",
    "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80",
    "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80",
];

const TeamGallerySection = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="relative py-24 overflow-hidden">
            <div className="container mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
                >
                    <div>
                        <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-tertiary mb-4">
                            Our Family
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
                            One <span className="text-gradient-cyan">Team</span>
                        </h2>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold"
                    >
                        View Gallery <ArrowRight size={18} />
                    </motion.button>
                </motion.div>
            </div>

            {/* Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-6 px-4 hide-scrollbar snap-x">
                {teamImages.map((src, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        onMouseEnter={() => setHoveredIndex(i)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onClick={() => setSelectedImage(src)}
                        className="flex-shrink-0 snap-center cursor-pointer"
                    >
                        <motion.div
                            animate={{
                                scale: hoveredIndex === i ? 1.02 : 1,
                                opacity: hoveredIndex !== null && hoveredIndex !== i ? 0.5 : 1
                            }}
                            className="relative w-[260px] md:w-[300px] aspect-[3/4] rounded-xl overflow-hidden"
                        >
                            <Image
                                src={src}
                                alt={`Gallery ${i + 1}`}
                                fill
                                className="object-cover transition-transform duration-500 hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                        </motion.div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox */}
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-xl"
                    onClick={() => setSelectedImage(null)}
                >
                    <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
                        <X size={24} />
                    </button>
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="relative w-full max-w-3xl aspect-[3/4] rounded-2xl overflow-hidden"
                    >
                        <Image src={selectedImage} alt="Full size" fill className="object-cover" />
                    </motion.div>
                </motion.div>
            )}
        </section>
    );
};

export default TeamGallerySection;
