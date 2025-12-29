
import { motion } from 'framer-motion';
import { industries } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const Industries = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-3xl md:text-4xl font-bold mb-4"
            >
              Industries Served
            </motion.h2>
            <p className="text-muted-foreground">
              Tailored support for every sector of the maritime economy.
            </p>
          </div>
          <Link to="/industries">
            <Button variant="ghost" className="text-accent hover:text-accent/80 hover:bg-accent/10">
              View All Industries
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${industry.image})`,
                  backgroundColor: '#0a192f'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-white font-bold text-xl mb-2">{industry.name}</h3>
                <div className="w-full h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
