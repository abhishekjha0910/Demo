
import { motion } from 'framer-motion';
import { GlobalMap } from './GlobalMap';

export const GlobalPresence = () => {
  return (
    <section className="py-24 bg-card border-t border-border relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-bold uppercase tracking-wider text-sm mb-4 block">
                Global Operations
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                Delivering to Every Major Port, Worldwide.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our strategic logistics hubs in Dubai, Singapore, and Rotterdam enable us to
                dispatch critical spares to any vessel, anywhere, within the shortest possible timeframes.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-xl mb-2 text-foreground">Dubai HQ</h4>
                <p className="text-sm text-muted-foreground">
                  Central distribution center for Middle East & Africa.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2 text-foreground">Europe Hub</h4>
                <p className="text-sm text-muted-foreground">
                  Rotterdam warehouse serving Northern Europe & Mediterranean.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2 text-foreground">Asia Pacific</h4>
                <p className="text-sm text-muted-foreground">
                  Singapore logistics partner for fast Asian delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Element - Interactive Map */}
          <div className="flex-1 w-full min-h-[400px]">
            <GlobalMap />
          </div>
        </div>
      </div>
    </section>
  );
};
