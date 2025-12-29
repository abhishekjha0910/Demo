
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, FileText, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { products } from '@/data/mockData';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

import { useQuoteStore } from '@/store/quoteStore';
import { useToast } from "@/hooks/use-toast";
import { Plus } from 'lucide-react';
import { ProductSchematic } from '@/components/ProductSchematic';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === Number(id));
    const addItem = useQuoteStore((state) => state.addItem);
    const { toast } = useToast();

    const handleAddToQuote = () => {
        if (product) {
            addItem({
                id: product.id,
                name: product.name,
                image: product.image,
            });
            toast({
                title: "Added to Quote",
                description: `${product.name} has been added to your request list.`,
            });
        }
    };

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navigation />
                <div className="flex-1 flex flex-col items-center justify-center p-8">
                    <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
                    <Link to="/products">
                        <Button>Back to Products</Button>
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navigation />

            <main className="flex-1 pt-24 pb-20">
                <div className="container-custom">
                    {/* Breadcrumb / Back */}
                    <Link to="/products" className="inline-flex items-center text-muted-foreground hover:text-accent mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Catalog
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                        {/* Image Gallery Mock (Single Image for now) */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="rounded-3xl overflow-hidden bg-muted border border-border"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover min-h-[400px]"
                            />
                        </motion.div>

                        {/* Product Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div>
                                <Badge className="mb-4 bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">
                                    {product.category}
                                </Badge>
                                <h1 className="font-display text-4xl font-bold mb-4">{product.name}</h1>
                                <p className="text-xl text-muted-foreground leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            {/* Key Specs */}
                            <div className="bg-card border border-border rounded-xl p-6">
                                <h3 className="font-bold text-lg mb-4">Technical Specifications</h3>
                                <ul className="space-y-3">
                                    {product.specs.map((spec, index) => (
                                        <li key={index} className="flex items-center gap-3 text-foreground/80">
                                            <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                                            {spec}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button
                                    size="lg"
                                    className="flex-1 text-lg bg-accent text-accent-foreground hover:bg-accent/90"
                                    onClick={handleAddToQuote}
                                >
                                    <Plus className="w-5 h-5 mr-2" />
                                    Add to Quote Request
                                </Button>
                                <Button size="lg" variant="outline" className="flex-1 text-lg flex items-center gap-2">
                                    <MessageCircle className="w-5 h-5" />
                                    WhatsApp
                                </Button>
                            </div>

                            {/* Support Info */}
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-muted rounded-lg">
                                        <FileText className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm">Datasheet</div>
                                        <div className="text-xs text-muted-foreground">PDF Download</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-muted rounded-lg">
                                        <Phone className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm">Tech Support</div>
                                        <div className="text-xs text-muted-foreground">24/7 Expert Help</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Interactive Schematic */}
                    <div className="mb-16">
                        <h2 className="font-display text-2xl font-bold mb-6">Interactive Schematic</h2>
                        <ProductSchematic image={product.image} />
                    </div>

                    {/* Additional Details Tabs (Mock) */}
                    <div className="border-t border-border pt-16">
                        <h2 className="font-display text-2xl font-bold mb-8">Description & Applications</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-muted-foreground leading-relaxed">
                            <div className="col-span-2 space-y-4">
                                <p>
                                    Engineered for the demanding marine environment, the {product.name} offers superior reliability and performance.
                                    Constructed with marine-grade materials to withstand corrosion, vibration, and extreme temperature fluctuations using standard marine industry protocols.
                                </p>
                                <p>
                                    Compatible with most major automation systesm and easily integrated into existing bridge or engine room consoles.
                                    Our team provides full installation support and commissioning services at major ports.
                                </p>
                            </div>
                            <div className="bg-muted/30 p-6 rounded-xl space-y-4">
                                <h3 className="font-bold text-foreground">Ideal For:</h3>
                                <ul className="list-disc pl-4 space-y-2">
                                    <li>Container Vessels</li>
                                    <li>Oil & Chemical Tankers</li>
                                    <li>Offshore Supply Vessels</li>
                                    <li>Passenger Ferries</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetail;
