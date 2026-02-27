import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Images
import heroImg from "@/assets/images/hero.jpg";
import project1 from "@/assets/images/project_1.jpg";
import project2 from "@/assets/images/project_2.jpg";
import project3 from "@/assets/images/project_3.jpg";
import project4 from "@/assets/images/project_4.jpg";
import project5 from "@/assets/images/project_5.jpg";
import project6 from "@/assets/images/project_6.jpg";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-background/80 backdrop-blur-xl border-b py-4' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/">
            <a className="font-heading text-xl md:text-2xl font-bold tracking-tighter" data-testid="nav-logo">RAMI BUILDERS</a>
          </Link>
          
          <div className="hidden md:flex space-x-12 text-[11px] font-bold uppercase tracking-[0.2em]">
            <a href="#work" className="hover:opacity-50 transition-opacity" data-testid="nav-link-work">Our Work</a>
            <a href="#services" className="hover:opacity-50 transition-opacity" data-testid="nav-link-services">Services</a>
            <a href="#contact" className="hover:opacity-50 transition-opacity" data-testid="nav-link-contact">Contact</a>
          </div>

          <button 
            className="md:hidden" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-start justify-center p-12 space-y-8 md:hidden"
          >
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-bold tracking-tighter">OUR WORK</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-bold tracking-tighter">SERVICES</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-bold tracking-tighter">CONTACT</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <section className="relative h-[90vh] w-full flex flex-col justify-center overflow-hidden bg-white text-black">
      <div className="absolute inset-0 opacity-10">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          src={heroImg} 
          className="w-full h-full object-cover grayscale" 
        />
      </div>
      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold leading-[0.85] tracking-tighter mb-8">
            REFINING<br/>HOMES.
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-xl opacity-80 leading-relaxed mb-12">
            Professional general contracting specializing in high-end residential renovations and bespoke interior works. Defined by precision and transparency.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              className="rounded-full bg-black text-white hover:opacity-80 px-8 h-14 text-sm font-bold uppercase tracking-widest"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </Button>
            <Button 
              variant="outline"
              className="rounded-full border-black text-black hover:bg-black hover:text-white px-8 h-14 text-sm font-bold uppercase tracking-widest"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectGrid = () => {
  const projects = [
    { id: "upper-east-side", title: "Upper East Side", location: "Manhattan", img: project1 },
    { id: "brooklyn-townhouse", title: "Brooklyn Townhouse", location: "Williamsburg", img: project2 },
    { id: "penthouse-loft", title: "Penthouse Loft", location: "SoHo", img: project3 },
    { id: "modern-kitchen", title: "Modern Kitchen", location: "Tribeca", img: project4 },
    { id: "master-suite", title: "Master Suite", location: "West Village", img: project5 },
    { id: "boutique-office", title: "Boutique Office", location: "Flatiron", img: project6 },
  ];

  return (
    <section id="work" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase">Recent<br/>Projects</h2>
          <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] font-bold">New York City</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {projects.map((project, i) => (
            <Link key={i} href={`/project/${project.id}`}>
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative aspect-[4/5] overflow-hidden bg-muted cursor-pointer"
              >
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white text-[9px] uppercase tracking-[0.4em] font-bold mb-2">{project.location}</p>
                  <h3 className="text-white text-3xl font-bold tracking-tighter">{project.title}</h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    "Residential Renovation",
    "Interior Remodeling",
    "Custom Kitchens",
    "Luxury Bathrooms",
    "Bespoke Millwork",
    "Interior Architecture"
  ];

  return (
    <section id="services" className="py-32 bg-zinc-950 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold mb-24 opacity-30">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-1">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center justify-between py-10 border-t border-white/5 hover:border-white transition-colors cursor-default"
            >
              <h3 className="text-2xl md:text-3xl font-bold tracking-tighter uppercase transition-transform duration-300 group-hover:translate-x-4">{service}</h3>
              <Plus className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-12">Let's Talk<br/>Detail</h2>
            <div className="space-y-12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted-foreground mb-4">Inquiries</p>
                <a href="mailto:hello@ramibuilders.com" className="text-2xl md:text-3xl font-medium border-b border-foreground/20 pb-1 hover:border-foreground transition-all">hello@ramibuilders.com</a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted-foreground mb-4">Office</p>
                <p className="text-2xl md:text-3xl font-medium">New York City, NY</p>
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-50 p-12 border border-border">
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">Full Name</label>
                <Input className="bg-transparent border-t-0 border-x-0 border-b border-foreground/10 rounded-none focus-visible:ring-0 focus-visible:border-foreground h-12 px-0 text-xl font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">Email Address</label>
                <Input type="email" className="bg-transparent border-t-0 border-x-0 border-b border-foreground/10 rounded-none focus-visible:ring-0 focus-visible:border-foreground h-12 px-0 text-xl font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">Project Vision</label>
                <Textarea className="bg-transparent border-t-0 border-x-0 border-b border-foreground/10 rounded-none focus-visible:ring-0 focus-visible:border-foreground min-h-[100px] px-0 text-xl font-medium resize-none shadow-none" />
              </div>
              <Button className="w-full h-16 rounded-none bg-black text-white hover:opacity-90 font-bold uppercase tracking-widest text-xs">
                Send Inquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      <Navbar />
      <Hero />
      <ProjectGrid />
      <Services />
      <Contact />
      <footer className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">© 2024 RAMI BUILDERS</p>
          <div className="flex space-x-12 text-[10px] uppercase tracking-[0.4em] font-bold">
            <a href="#" className="hover:opacity-40 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-40 transition-opacity">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
