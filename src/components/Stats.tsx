
import { motion } from 'framer-motion';
import { Truck, Users, Globe, Award } from 'lucide-react';
import { AnimatedCounter } from './ui/AnimatedCounter';

const stats = [
  {
    value: 15,
    suffix: "+",
    label: "Years Experience",
    icon: Award,
    description: "Serving the maritime industry with excellence"
  },
  {
    value: 120,
    suffix: "+",
    label: "Ports Served",
    icon: Globe,
    description: "Global logistics network covering major hubs"
  },
  {
    value: 5000,
    suffix: "+",
    label: "Parts Delivered",
    icon: Truck,
    description: "Critical spares delivered on time, every time"
  },
  {
    value: 800,
    suffix: "+",
    label: "Happy Clients",
    icon: Users,
    description: "Trusted by ship owners and management companies"
  }
];

export const Stats = () => {
  return (
    <section className="py-20 bg-accent/5 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative group p-6 rounded-2xl bg-background border border-border hover:border-accent/50 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/70">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </h3>
              </div>
              <h4 className="text-lg font-bold mb-2">{stat.label}</h4>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
