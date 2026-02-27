import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Plus } from "lucide-react";

const ServicesPage = () => {
  const services = [
    "Residential Renovation",
    "Interior Remodeling",
    "Custom Kitchens",
    "Luxury Bathrooms",
    "Bespoke Millwork",
    "Interior Architecture"
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-white selection:text-black">
      <Navbar />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-32"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-8">Our<br/>Expertise</h1>
            <p className="text-xl md:text-2xl text-white/50 max-w-2xl font-light leading-relaxed">
              We provide comprehensive construction and renovation services, handling every detail from structural changes to the finest interior finishes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-1">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center justify-between py-12 border-t border-white/5 hover:border-white transition-colors cursor-default"
              >
                <h3 className="text-2xl md:text-4xl font-bold tracking-tighter uppercase transition-transform duration-300 group-hover:translate-x-4">{service}</h3>
                <Plus className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <footer className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">© 2024 RAMI BUILDERS</p>
        </div>
      </footer>
    </div>
  );
};

export default ServicesPage;
