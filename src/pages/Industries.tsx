
import { motion } from 'framer-motion';
import { industries } from '@/data/mockData';
import { Button } from '@/components/ui/button';

const Industries = () => {
    return (
        <div className="pt-20 min-h-screen">
            <div className="container-custom py-20">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="font-display text-4xl font-bold mb-6">Industries We Serve</h1>
                    <p className="text-xl text-muted-foreground">
                        Tailored solutions for the diverse needs of the maritime and offshore sectors.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {industries.map((industry, index) => (
                        <motion.div
                            key={industry.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={industry.image}
                                    alt={industry.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-3xl font-display font-bold text-white mb-3">{industry.name}</h3>
                                <p className="text-white/80 mb-6 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {industry.description}
                                </p>
                                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200">
                                    View Solutions
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Industries;
