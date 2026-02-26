import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Images
import heroImg from "@/assets/images/hero.jpg";
import residentialImg from "@/assets/images/residential.jpg";
import commercialImg from "@/assets/images/commercial.jpg";
import developmentImg from "@/assets/images/development.jpg";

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
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md border-b py-4' : 'bg-transparent text-white py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/">
            <a className="font-heading text-2xl md:text-3xl font-bold tracking-wider uppercase" data-testid="nav-logo">Rami Builders</a>
          </Link>
          
          <div className="hidden md:flex space-x-10 text-sm font-medium uppercase tracking-widest">
            <a href="#divisions" className="hover:text-primary transition-colors" data-testid="nav-link-divisions">Divisions</a>
            <a href="#rules" className="hover:text-primary transition-colors" data-testid="nav-link-rules">Our Rules</a>
            <a href="#contact" className="hover:text-primary transition-colors" data-testid="nav-link-contact">Contact</a>
          </div>

          <Button 
            variant={scrolled ? "default" : "secondary"} 
            className="hidden md:flex rounded-none font-heading uppercase tracking-widest"
            data-testid="nav-button-contact"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Let's Talk
          </Button>

          <button 
            className="md:hidden z-50" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-8 h-8 text-foreground" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center space-y-8 p-6 md:hidden">
          <a href="#divisions" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-heading font-bold uppercase tracking-wider hover:text-primary transition-colors">Divisions</a>
          <a href="#rules" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-heading font-bold uppercase tracking-wider hover:text-primary transition-colors">Our Rules</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-heading font-bold uppercase tracking-wider hover:text-primary transition-colors">Contact</a>
          <Button 
            size="lg"
            className="rounded-none font-heading uppercase tracking-widest w-full mt-8"
            onClick={() => {
              setMobileMenuOpen(false);
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Let's Talk
          </Button>
        </div>
      )}
    </>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-end pb-24 md:pb-32 overflow-hidden">
      <div className="absolute inset-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={heroImg} 
          alt="Modern building" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>
      <div className="container relative z-10 mx-auto px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-heading font-bold text-white uppercase leading-[0.85] max-w-6xl"
        >
          Built like<br/>
          <span className="text-primary">New Yorkers.</span><br/>
          No BS.
        </motion.h1>
      </div>
    </section>
  );
};

const Intro = () => {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-medium leading-tight mb-12"
        >
          A full service general contracting firm driven by communication and defined by results. We partner with clients to bring vision and execution into perfect alignment.
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background font-heading uppercase tracking-widest gap-3 h-14 px-8 text-sm md:text-base"
            data-testid="button-explore-portfolio"
          >
            Explore our portfolio <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const Divisions = () => {
  const divisions = [
    {
      title: "Residential",
      desc: "Specializing in complex, high-end residential renovations that range from combining units to adding new levels above or below.",
      img: residentialImg
    },
    {
      title: "Commercial",
      desc: "Delivering elevated commercial spaces — from food and beverage to offices, lobbies, and fitness centers.",
      img: commercialImg
    },
    {
      title: "Development",
      desc: "Constructing ground-up developments with the expertise and certification to build to Passive House standards.",
      img: developmentImg
    }
  ];

  return (
    <section id="divisions" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold uppercase leading-none"
            >
              Three distinct<br/>divisions.
            </motion.h2>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <p className="text-2xl md:text-4xl font-light text-muted-foreground uppercase tracking-wide">Big vision. <span className="text-foreground font-bold">Zero excuses.</span></p>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {divisions.map((div, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="group relative h-[500px] md:h-[700px] overflow-hidden"
              data-testid={`card-division-${div.title.toLowerCase()}`}
            >
              <img src={div.img} alt={div.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold text-white uppercase mb-4 tracking-wider">{div.title}</h3>
                  <p className="text-white/80 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-4">{div.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Rules = () => {
  const rules = [
    { title: "Communicate early", desc: "We keep you in the loop from day one so nothing feels unclear or unexpected." },
    { title: "Build together", desc: "We work side-by-side with you and your team so decisions are fast and aligned." },
    { title: "Finish Strong", desc: "We stay locked in through the last detail, because the ending matters as much as the start." }
  ];

  return (
    <section id="rules" className="py-32 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold uppercase leading-[0.9]"
          >
            Plan together.<br/>
            <span className="text-primary">Lead with truth.</span><br/>
            Deliver solutions.
          </motion.h2>
          <p className="text-2xl mt-6 text-background/60 uppercase tracking-widest font-heading">It's how we build.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
          {rules.map((rule, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="border-t-4 border-primary pt-8"
              data-testid={`card-rule-${i}`}
            >
              <h3 className="text-3xl font-heading font-bold uppercase mb-6 tracking-wide">{rule.title}</h3>
              <p className="text-background/70 text-xl leading-relaxed">{rule.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold uppercase mb-8 leading-[0.9]"
          >
            Got a project?<br/>
            <span className="text-primary">Let's talk.</span>
          </motion.h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-lg">
            We value your vision and promise to deliver excellence from the ground up.
          </p>
          <div className="space-y-6 text-lg">
            <div className="flex flex-col">
              <span className="font-heading uppercase tracking-widest text-sm text-muted-foreground mb-1">Email</span>
              <a href="mailto:info@ramibuilders.com" className="text-2xl font-medium hover:text-primary transition-colors">info@ramibuilders.com</a>
            </div>
            <div className="flex flex-col">
              <span className="font-heading uppercase tracking-widest text-sm text-muted-foreground mb-1">Phone</span>
              <a href="tel:+15551234567" className="text-2xl font-medium hover:text-primary transition-colors">(555) 123-4567</a>
            </div>
            <div className="flex flex-col">
              <span className="font-heading uppercase tracking-widest text-sm text-muted-foreground mb-1">Office</span>
              <span className="text-xl">New York, NY</span>
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card p-8 md:p-12 border border-border"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-heading font-bold uppercase tracking-wider text-muted-foreground">First Name</label>
                <Input 
                  className="rounded-none border-b-2 border-t-0 border-l-0 border-r-0 border-border focus-visible:ring-0 focus-visible:border-primary px-0 bg-transparent text-lg shadow-none h-12" 
                  placeholder="John" 
                  data-testid="input-firstname"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-heading font-bold uppercase tracking-wider text-muted-foreground">Last Name</label>
                <Input 
                  className="rounded-none border-b-2 border-t-0 border-l-0 border-r-0 border-border focus-visible:ring-0 focus-visible:border-primary px-0 bg-transparent text-lg shadow-none h-12" 
                  placeholder="Doe" 
                  data-testid="input-lastname"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-heading font-bold uppercase tracking-wider text-muted-foreground">Email</label>
              <Input 
                type="email" 
                className="rounded-none border-b-2 border-t-0 border-l-0 border-r-0 border-border focus-visible:ring-0 focus-visible:border-primary px-0 bg-transparent text-lg shadow-none h-12" 
                placeholder="john@example.com" 
                data-testid="input-email"
              />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-heading font-bold uppercase tracking-wider text-muted-foreground">Project Details</label>
              <Textarea 
                className="rounded-none border-b-2 border-t-0 border-l-0 border-r-0 border-border focus-visible:ring-0 focus-visible:border-primary px-0 bg-transparent text-lg min-h-[120px] shadow-none resize-none" 
                placeholder="Tell us about your vision..." 
                data-testid="input-details"
              />
            </div>
            <Button 
              size="lg" 
              className="w-full rounded-none font-heading uppercase tracking-widest text-lg h-16 mt-4"
              data-testid="button-submit-contact"
            >
              Submit Inquiry
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Intro />
      <Divisions />
      <Rules />
      <Contact />
      <footer className="py-12 text-center text-sm font-heading tracking-widest uppercase text-muted-foreground border-t border-border bg-background">
        <p>© {new Date().getFullYear()} Rami Builders. All rights reserved.</p>
      </footer>
    </div>
  );
}
