import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Smart Crop Monitoring Dashboard",
      description: "Real-time AI-powered crop health analysis with predictive yield insights and automated alert systems",
      image: project1,
      tags: ["AI Analytics", "IoT Sensors", "Cloud Platform"],
    },
    {
      title: "Drone-Assisted Crop Health Mapping",
      description: "Autonomous drone fleet for precision agriculture with thermal imaging and multispectral analysis",
      image: project2,
      tags: ["Computer Vision", "Thermal Imaging", "Autonomous Systems"],
    },
    {
      title: "Sustainable Farming Analytics Cloud",
      description: "Comprehensive data platform aggregating climate, soil, and market intelligence for informed decisions",
      image: project3,
      tags: ["Big Data", "ML Models", "Climate Intelligence"],
    },
    {
      title: "Carbon-Neutral Supply Chain Intelligence",
      description: "End-to-end supply chain optimization focused on reducing carbon footprint and maximizing sustainability",
      image: project4,
      tags: ["Blockchain", "Carbon Tracking", "Logistics AI"],
    },
  ];

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(hsl(var(--eco-cyan) / 0.2) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--eco-cyan) / 0.2) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-secondary text-glow-cyan">Innovation</span> Showcase
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cutting-edge projects redefining the future of sustainable agriculture
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden hover:glass-strong hover:glow-cyan transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
                <div className="absolute top-4 right-4 p-2 glass rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={20} className="text-primary" />
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 glass rounded-full text-sm text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
