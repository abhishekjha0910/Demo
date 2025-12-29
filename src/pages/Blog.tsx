
import { motion } from 'framer-motion';
import { blogPosts } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
    return (
        <div className="pt-20 min-h-screen bg-muted/20">
            <div className="container-custom py-20">
                <div className="mb-16">
                    <h1 className="font-display text-4xl font-bold mb-4">Technical Updates & Insights</h1>
                    <p className="text-xl text-muted-foreground">
                        Stay informed with the latest trends in marine engineering, automation, and regulations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4">
                                    <Badge className="bg-white/90 text-black hover:bg-white">{post.category}</Badge>
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> Admin</span>
                                </div>

                                <h3 className="font-display text-xl font-bold mb-3 hover:text-accent transition-colors cursor-pointer">
                                    {post.title}
                                </h3>

                                <p className="text-muted-foreground text-sm mb-6 flex-1">
                                    {post.excerpt}
                                </p>

                                <Button variant="link" className="p-0 h-auto self-start text-accent hover:text-accent/80">
                                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
