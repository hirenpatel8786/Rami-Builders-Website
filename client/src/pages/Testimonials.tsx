import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const Testimonials = () => {
  const reviews = [
    {
      author: "Michael Sterling",
      role: "Upper East Side Resident",
      text: "The level of precision Rami Builders brought to our pre-war renovation was extraordinary. They understood the nuance of the building's history while modernizing it perfectly.",
      date: "Spring 2024"
    },
    {
      author: "Sarah Jenkins",
      role: "Architect, SJ Design",
      text: "Working with Rami is a dream for any architect. Their attention to detail and ability to solve complex structural issues without compromising the aesthetic is unmatched.",
      date: "Winter 2023"
    },
    {
      author: "David Chen",
      role: "Tribeca Loft Owner",
      text: "Transparency was key for us. We were kept informed at every stage. No surprises, just impeccable craftsmanship and a stunning final result.",
      date: "Fall 2023"
    },
    {
      author: "Elena Rodriguez",
      role: "West Village Homeowner",
      text: "They treated our home with incredible respect. The project was finished on schedule, and the bespoke cabinetry they installed is a work of art.",
      date: "Summer 2023"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      <Navbar />
      <main className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-32"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-8">Client<br/>Perspectives</h1>
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">Our reputation is built by those we build for.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-12 md:p-20 flex flex-col justify-between"
              >
                <p className="text-2xl md:text-3xl font-light leading-relaxed mb-12 italic">
                  "{review.text}"
                </p>
                <div>
                  <h3 className="text-xl font-bold tracking-tighter uppercase">{review.author}</h3>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mt-1">{review.role} — {review.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <footer className="py-20 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">© 2024 RAMI BUILDERS</p>
        </div>
      </footer>
    </div>
  );
};

export default Testimonials;
