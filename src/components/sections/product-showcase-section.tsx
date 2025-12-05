"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const products = [
    {
        id: 1,
        name: "Classic Lager",
        description: "Crisp, refreshing, and timeless. Our signature brew that started it all.",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600&q=80",
        badge: "Best Seller",
        abv: "4.5%",
        ibu: "18"
    },
    {
        id: 2,
        name: "Bold IPA",
        description: "Hoppy, intense, and full of character. For the adventurous palate.",
        image: "https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=600&q=80",
        badge: "New",
        abv: "6.2%",
        ibu: "55"
    },
    {
        id: 3,
        name: "Golden Ale",
        description: "Smooth, balanced, and perfectly crafted for any occasion.",
        image: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=600&q=80",
        badge: "Award Winner",
        abv: "5.0%",
        ibu: "22"
    }
];

export default function ProductShowcaseSection() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1559526324-593bc073d938?w=1920&q=80"
                    alt="Brewery"
                    fill
                    className="object-cover opacity-10"
                />
            </div>

            <div className="container relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-accent mb-4">
                        Our Collection
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
                        Crafted with <span className="text-gradient">Passion</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        Every bottle represents our commitment to quality and the art of brewing.
                    </p>
                </motion.div>

                {/* Products Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {products.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            onMouseEnter={() => setHoveredId(product.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <motion.div
                                whileHover={{ y: -8 }}
                                className="group relative rounded-2xl overflow-hidden glass cursor-pointer"
                            >
                                {/* Badge */}
                                <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-semibold">
                                    {product.badge}
                                </span>

                                {/* Image */}
                                <div className="relative aspect-[4/5]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                                </div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-display text-xl text-foreground group-hover:text-gradient transition-all">
                                            {product.name}
                                        </h3>
                                        <motion.div
                                            animate={{ opacity: hoveredId === product.id ? 1 : 0 }}
                                            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
                                        >
                                            <ArrowUpRight size={14} className="text-primary" />
                                        </motion.div>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                                    <div className="flex gap-4 text-xs text-muted-foreground">
                                        <span>ABV: <span className="text-primary font-mono">{product.abv}</span></span>
                                        <span>IBU: <span className="text-accent font-mono">{product.ibu}</span></span>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
