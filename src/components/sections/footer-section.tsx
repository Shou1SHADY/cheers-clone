"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Twitter } from 'lucide-react';

const footerLinks = [
    {
        title: 'Company',
        links: [
            { name: 'About', href: '#about' },
            { name: 'Our Story', href: '#story' },
            { name: 'Careers', href: '#careers' },
            { name: 'Contact', href: '#contact' },
        ]
    },
    {
        title: 'Products',
        links: [
            { name: 'Classic Lager', href: '#' },
            { name: 'Bold IPA', href: '#' },
            { name: 'Golden Ale', href: '#' },
            { name: 'Limited Editions', href: '#' },
        ]
    },
    {
        title: 'Resources',
        links: [
            { name: 'Brewery Tours', href: '#' },
            { name: 'Press Kit', href: '#' },
            { name: 'Blog', href: '#' },
            { name: 'FAQ', href: '#' },
        ]
    }
];

const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
    { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
];

const FooterSection = () => {
    return (
        <footer className="relative pt-24 pb-8 overflow-hidden">
            {/* Top gradient */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <div className="container">
                {/* Main Footer Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <span className="font-display text-3xl font-bold tracking-tight text-foreground">
                                CHEERS
                                <span className="text-gradient">.</span>
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
                            Crafting exceptional beers for 15 years. From our family to yours.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {footerLinks.map((column) => (
                        <div key={column.title}>
                            <h4 className="font-display text-sm font-semibold text-foreground mb-4">
                                {column.title}
                            </h4>
                            <ul className="space-y-3">
                                {column.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                                        >
                                            {link.name}
                                            <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter */}
                <div className="py-8 border-y border-white/5 mb-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="font-display text-lg font-semibold text-foreground mb-1">
                                Stay in the loop
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Get updates on new brews and events.
                            </p>
                        </div>
                        <div className="flex w-full md:w-auto gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-surface border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                            />
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-glow transition-all duration-300"
                            >
                                Subscribe
                            </motion.button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                    <p>© 2025 Cheers SB. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-foreground transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterSection;
