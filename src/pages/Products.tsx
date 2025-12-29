
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { products } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { useQuoteStore } from '@/store/quoteStore';
import { useToast } from "@/hooks/use-toast";

const Products = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const addItem = useQuoteStore((state) => state.addItem);
    const { toast } = useToast();

    const categories = ['All', 'Automation', 'Mechanical', 'Electrical', 'Sensors', 'Power'];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-20 min-h-screen">
            <div className="bg-muted/30 py-12">
                <div className="container-custom">
                    <h1 className="font-display text-4xl font-bold mb-4">Our Products</h1>
                    <p className="text-muted-foreground max-w-2xl">
                        Explore our extensive catalog of marine components, from main engine automation to
                        consumable sensors. We supply OEM and high-quality aftermarket equivalents.
                    </p>
                </div>
            </div>

            <div className="container-custom py-12">
                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        {categories.map(category => (
                            <Button
                                key={category}
                                variant={selectedCategory === category ? 'accent' : 'outline'}
                                onClick={() => setSelectedCategory(category)}
                                size="sm"
                                className="rounded-full"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9 bg-background"
                        />
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full hover:shadow-lg transition-shadow duration-300 overflow-hidden group border-border/50">
                                <div className="relative h-48 overflow-hidden bg-muted">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 inset-x-3 flex justify-between">
                                        <Badge variant="secondary" className="backdrop-blur-md bg-white/80 text-black">
                                            {product.category}
                                        </Badge>
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl line-clamp-1">{product.name}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="line-clamp-2 mb-4">
                                        {product.description}
                                    </CardDescription>
                                    <ul className="text-sm text-foreground/80 space-y-1">
                                        {product.specs.map((spec, i) => (
                                            <li key={i} className="flex items-center gap-2">
                                                <span className="w-1 h-1 bg-accent rounded-full" />
                                                {spec}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                                <CardFooter className="flex gap-2 p-4 pt-0">
                                    <Link to={`/products/${product.id}`} className="flex-1">
                                        <Button className="w-full group" variant="outline" size="sm">
                                            Details
                                            <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                    <Button
                                        size="sm"
                                        variant="accent"
                                        className="px-3"
                                        onClick={() => {
                                            addItem({ id: product.id, name: product.name, image: product.image });
                                            toast({ title: "Added", description: "Added to quote list." });
                                        }}
                                    >
                                        <Plus className="w-4 h-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No products found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
