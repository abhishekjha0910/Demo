
import { motion } from 'framer-motion';
import { services } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Services = () => {
    return (
        <div className="pt-20 min-h-screen">
            <div className="bg-navy-deep text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-hero-gradient opacity-90" />
                <div className="container-custom relative z-10 text-center">
                    <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                        Comprehensive marine solutions from sourcing to technical support.
                        We ensure your vessel operates at peak efficiency.
                    </p>
                </div>
            </div>

            <div className="container-custom py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-8 rounded-2xl border border-border bg-card hover:border-accent/50 transition-colors duration-300"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <service.icon className="w-24 h-24 text-accent" />
                            </div>

                            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <service.icon className="w-7 h-7 text-accent" />
                            </div>

                            <h3 className="font-display text-2xl font-bold mb-4">{service.title}</h3>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                {service.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {[1, 2, 3].map((_, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                                        <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                                        <span>Specialized capability ensuring minimal downtime.</span>
                                    </li>
                                ))}
                            </ul>

                            <Button variant="link" className="p-0 h-auto group-hover:text-accent">
                                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Global Logistics Section */}
            <section className="py-20 bg-muted/30">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1 space-y-6">
                            <h2 className="font-display text-3xl font-bold">Global Logistics & Supply Chain</h2>
                            <p className="text-muted-foreground text-lg">
                                We understand that a spare part is only valuable if it reaches the vessel on time.
                                Our logistics team operates 24/7 to coordinate deliveries to any major port worldwide.
                            </p>
                            <div className="grid grid-cols-2 gap-6 pt-4">
                                <div className="p-4 bg-background rounded-xl border border-border text-center">
                                    <div className="text-3xl font-bold text-accent mb-1">24h</div>
                                    <div className="text-sm text-muted-foreground">Response Time</div>
                                </div>
                                <div className="p-4 bg-background rounded-xl border border-border text-center">
                                    <div className="text-3xl font-bold text-accent mb-1">100+</div>
                                    <div className="text-sm text-muted-foreground">Logistics Partners</div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 h-[400px] w-full bg-slate-800 rounded-2xl relative overflow-hidden group">
                            {/* Pseudo Map */}
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity duration-700"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <h3 className="text-white font-bold text-xl mb-2">Real-Time Tracking</h3>
                                <p className="text-white/70 text-sm">Monitor your shipments from our warehouse to your gangway.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
