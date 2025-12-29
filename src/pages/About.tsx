
import { motion } from 'framer-motion';
import { BadgeCheck, Globe, Truck, Users, Award, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
    return (
        <div className="pt-20 min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 bg-muted/30 overflow-hidden">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                            About <span className="text-gradient">MarineTech</span>
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Based in Dubai, MarineTech is a premier global supplier of marine machinery, ship spares,
                            automation parts, and electrical components. Since 2010, we have served port operators
                            and ship owners with reliability and precision.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="inline-block p-3 rounded-2xl bg-accent/10">
                                <BadgeCheck className="w-8 h-8 text-accent" />
                            </div>
                            <h2 className="font-display text-3xl font-bold">Our Mission</h2>
                            <p className="text-muted-foreground">
                                To keep global fleets moving by providing the fastest, most reliable sourcing of
                                critical marine components and automation solutions, ensuring safety and efficiency at sea.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="inline-block p-3 rounded-2xl bg-accent/10">
                                <Globe className="w-8 h-8 text-accent" />
                            </div>
                            <h2 className="font-display text-3xl font-bold">Our Vision</h2>
                            <p className="text-muted-foreground">
                                To be the world’s most trusted partner in marine trading, recognized for our
                                technical expertise, global logistics network, and unwavering commitment to quality.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats - Why Choose Us */}
            <section className="py-20 bg-navy-deep text-white relative overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-10" />
                <div className="container-custom relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl font-bold mb-4">Why Global Leaders Choose Us</h2>
                        <p className="text-white/60">Delivering excellence across every nautical mile.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { icon: Users, label: "Active Clients", value: "500+" },
                            { icon: Truck, label: "Ports Served", value: "120+" },
                            { icon: Award, label: "Years Experience", value: "14+" },
                            { icon: Clock, label: "Delivery Success", value: "98%" },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
                            >
                                <div className="flex justify-center mb-4">
                                    <stat.icon className="w-8 h-8 text-accent" />
                                </div>
                                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                                <div className="text-sm text-white/60 uppercase tracking-wider">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline (Simplified) */}
            <section className="py-20">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl font-bold mb-4">Our Journey</h2>
                    </div>
                    <div className="max-w-3xl mx-auto border-l-2 border-border pl-8 space-y-12 relative">
                        {[
                            { year: "2010", title: "Foundation in Dubai", desc: "Started as a small trading firm for local tugs." },
                            { year: "2015", title: "Expansion to Automation", desc: "Launched dedicated automation repair division." },
                            { year: "2019", title: "Global Logistics Hub", desc: "Opened new warehouse to serve European and Asian markets." },
                            { year: "2024", title: "Digital Transformation", desc: "Implemented AI-driven sourcing for faster turnaround." },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-accent border-4 border-background" />
                                <h3 className="text-xl font-bold text-accent mb-2">{item.year}</h3>
                                <h4 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h4>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
