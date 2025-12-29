
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { products } from '@/data/mockData';

export const FeaturedProducts = () => {
  // Select top 3 products for the homepage
  const featured = products.slice(0, 3);

  return (
    <section className="py-24 bg-background">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block"
            >
              Our Catalog
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-3xl md:text-4xl font-bold"
            >
              Featured Marine Equipment
            </motion.h2>
          </div>
          <Link to="/products">
            <Button variant="outline" className="group">
              View All Products
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 bg-muted aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link to={`/products/${product.id}`}>
                    <Button variant="accent" className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
              <h3 className="font-display text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                {product.name}
              </h3>
              <p className="text-muted-foreground line-clamp-2 mb-4">
                {product.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-accent" />
                {product.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
