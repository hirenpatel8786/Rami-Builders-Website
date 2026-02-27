import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Images (using the same ones as Home for consistency)
import project1 from "@/assets/images/project_1.jpg";
import project2 from "@/assets/images/project_2.jpg";
import project3 from "@/assets/images/project_3.jpg";
import project4 from "@/assets/images/project_4.jpg";
import project5 from "@/assets/images/project_5.jpg";
import project6 from "@/assets/images/project_6.jpg";

const projectsData: Record<string, any> = {
  "upper-east-side": {
    title: "Upper East Side",
    client: "Manhattan Residence",
    location: "Upper East Side, NY",
    type: "Residential Renovation",
    space: "3,200 sq ft",
    description: "A comprehensive gut renovation of a classic pre-war apartment. We preserved the historic architectural details while integrating modern infrastructure and a minimalist interior aesthetic. The project involved custom millwork throughout and a complete reconfiguration of the master suite.",
    img: project1
  },
  "brooklyn-townhouse": {
    title: "Brooklyn Townhouse",
    client: "Williamsburg Private",
    location: "Williamsburg, Brooklyn",
    type: "Full Renovation",
    space: "4,500 sq ft",
    description: "This historic Brooklyn townhouse was transformed from a multi-unit building back into a single-family home. The design emphasizes raw materials—exposed brick, blackened steel, and white oak—creating a sophisticated industrial interior that reflects its neighborhood's character.",
    img: project2
  },
  "penthouse-loft": {
    title: "Penthouse Loft",
    client: "SoHo Collection",
    location: "SoHo, Manhattan",
    type: "Interior Works",
    space: "2,800 sq ft",
    description: "Located in the heart of SoHo, this penthouse loft required a delicate touch to balance high-end luxury with the building's industrial roots. We focused on custom-integrated lighting, a state-of-the-art chef's kitchen, and a seamless transition to the private roof garden.",
    img: project3
  },
  "modern-kitchen": {
    title: "Modern Kitchen",
    client: "Tribeca Living",
    location: "Tribeca, NY",
    type: "Specialized Remodel",
    space: "800 sq ft",
    description: "A precision-focused kitchen remodel in a Tribeca loft. The project features hand-selected marble surfaces, custom walnut cabinetry, and professional-grade appliances. The goal was to create a functional workspace that doubles as a minimalist centerpiece for entertaining.",
    img: project4
  },
  "master-suite": {
    title: "Master Suite",
    client: "West Village Estate",
    location: "West Village, NY",
    type: "Interior Renovation",
    space: "1,200 sq ft",
    description: "A sanctuary in the city. This master suite renovation focused on creating a spa-like environment through the use of natural stone, soft textures, and integrated wellness technology. The layout was opened up to maximize natural light and views of the streetscape.",
    img: project5
  },
  "boutique-office": {
    title: "Boutique Office",
    client: "Flatiron Creative",
    location: "Flatiron, NY",
    type: "Commercial Interior",
    space: "5,000 sq ft",
    description: "A modern workspace designed for a boutique creative agency. The interior focuses on collaborative zones and flexible meeting areas, all finished with a refined palette of greys and blacks to maintain a professional yet inspiring atmosphere.",
    img: project6
  }
};

const ProjectDetail = () => {
  const [match, params] = useRoute("/project/:id");
  const project = params?.id ? projectsData[params.id] : null;

  if (!project) return <div className="p-20 text-center">Project not found</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-black">
      {/* Navigation Header */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex space-x-8 text-[11px] font-bold uppercase tracking-[0.2em]">
            <Link href="/" className="hover:opacity-50 transition-opacity">Home</Link>
            <Link href="/" className="hover:opacity-50 transition-opacity">About</Link>
            <Link href="/" className="hover:opacity-50 transition-opacity">Projects</Link>
          </div>
          <Link href="/" className="font-heading text-xl font-bold tracking-tighter">RAMI BUILDERS</Link>
          <Button variant="outline" className="rounded-none border-white/20 text-white hover:bg-white hover:text-black text-[10px] uppercase tracking-widest px-6">
            Contact
          </Button>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20">
            {/* Left Sidebar Info */}
            <div className="lg:col-span-3">
              <div className="bg-white/5 p-8 border border-white/5 space-y-8 h-fit sticky top-32">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mb-2">Client</p>
                  <p className="text-xl font-medium">{project.client}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mb-2">Location</p>
                  <p className="text-xl font-medium">{project.location}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mb-2">Type</p>
                  <p className="text-xl font-medium">{project.type}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mb-2">Space</p>
                  <p className="text-xl font-medium">{project.space}</p>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-9">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-12">{project.title}</h1>
                <div className="max-w-3xl space-y-8 text-xl md:text-2xl text-white/70 leading-relaxed font-light">
                  <p>{project.description}</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Large Project Image */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-video w-full overflow-hidden grayscale"
          >
            <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
          </motion.div>

          {/* Back Button */}
          <div className="mt-20 flex justify-center">
            <Link href="/">
              <a className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold hover:opacity-50 transition-opacity">
                <ArrowLeft className="w-4 h-4" /> Back to Projects
              </a>
            </Link>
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

export default ProjectDetail;
