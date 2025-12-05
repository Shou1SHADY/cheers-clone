"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, X } from "lucide-react";
import { motion } from "framer-motion";

const videos = [
    {
        id: 1,
        title: "Brewery Tour",
        duration: "4:32",
        thumbnail: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&q=80"
    },
    {
        id: 2,
        title: "Meet The Team",
        duration: "3:15",
        thumbnail: "https://images.unsplash.com/photo-1584225064785-c62a8b43d148?w=600&q=80"
    },
    {
        id: 3,
        title: "Behind the Scenes",
        duration: "5:47",
        thumbnail: "https://images.unsplash.com/photo-1575037614876-c38a4c44f25f?w=600&q=80"
    },
];

const VideoShowcaseSection = () => {
    const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);

    return (
        <section className="relative py-24 overflow-hidden">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4">
                        Watch & Learn
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                        Our <span className="text-gradient">Story</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {videos.map((video, i) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => setSelectedVideo(video)}
                        >
                            <motion.div
                                whileHover={{ y: -8 }}
                                className="group relative rounded-2xl overflow-hidden glass cursor-pointer"
                            >
                                <div className="relative aspect-video">
                                    <Image
                                        src={video.thumbnail}
                                        alt={video.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-colors" />

                                    {/* Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg"
                                        >
                                            <Play className="w-6 h-6 fill-white text-white ml-1" />
                                        </motion.div>
                                    </div>

                                    {/* Duration */}
                                    <span className="absolute bottom-4 right-4 px-2 py-1 rounded bg-black/60 text-xs font-mono">
                                        {video.duration}
                                    </span>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-display text-lg group-hover:text-gradient transition-all">
                                        {video.title}
                                    </h3>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selectedVideo && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-xl"
                    onClick={() => setSelectedVideo(null)}
                >
                    <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
                        <X size={24} />
                    </button>
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-surface"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <Play size={64} className="text-primary mx-auto mb-4" />
                                <p className="text-muted-foreground">{selectedVideo.title}</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </section>
    );
};

export default VideoShowcaseSection;
