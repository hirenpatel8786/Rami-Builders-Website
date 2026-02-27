import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      <Navbar />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-12">Building<br/>Trust.</h1>
              <div className="space-y-8 text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
                <p>
                  Rami Builders is a New York-based general contracting firm founded on the principles of precision, transparency, and uncompromising quality. 
                </p>
                <p>
                  With over a decade of experience in high-end residential renovations, we have built our reputation by transforming complex visions into flawlessly executed realities. Our team specializes in bespoke interior works that require a meticulous eye for detail and a deep understanding of architectural integrity.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="aspect-[4/5] bg-zinc-100 overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dea58ef21?q=80&w=2000&auto=format&fit=crop" 
                alt="Architecture" 
                className="w-full h-full object-cover grayscale"
              />
            </motion.div>
          </div>
          
          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-border pt-20">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 mb-6">Our Philosophy</h3>
              <p className="text-lg leading-relaxed">We believe that a great build starts with a great relationship. Communication is our most important tool.</p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 mb-6">Our Process</h3>
              <p className="text-lg leading-relaxed">From initial walkthrough to the final punch list, every step is documented and verified for quality.</p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 mb-6">Our Promise</h3>
              <p className="text-lg leading-relaxed">We don't just finish projects; we deliver peace of mind and enduring value to every client.</p>
            </div>
          </div>
        </div>
      </main>
      <footer className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">© 2024 RAMI BUILDERS</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
