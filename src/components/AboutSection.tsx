import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Cpu, Droplets, Map } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Cpu,
      title: "AI-Powered Crop Analytics",
      description: "Real-time intelligence for optimal crop health and yield prediction",
      color: "primary",
    },
    {
      icon: Droplets,
      title: "Climate-Aware Irrigation",
      description: "Smart water management systems responding to weather patterns",
      color: "secondary",
    },
    {
      icon: Leaf,
      title: "Soil Nutrient Intelligence",
      description: "Precision soil analysis for sustainable fertilization strategies",
      color: "accent",
    },
    {
      icon: Map,
      title: "Smart Farm Automation",
      description: "Precision land mapping and autonomous farm operations",
      color: "primary",
    },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at center, hsl(var(--neon-green) / 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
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
            <span className="text-primary text-glow-green">About</span> AgriVerse
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A visionary startup transforming agriculture through cutting-edge technology.
            We're building an <span className="text-secondary">ambitious</span>, <span className="text-primary">innovative</span>, and <span className="text-accent">climate-forward</span> future for farming.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 hover:glass-strong hover:glow-green transition-all duration-300 group"
            >
              <div className={`inline-flex p-4 rounded-xl bg-${feature.color}/10 mb-6 group-hover:glow-green transition-all`}>
                <feature.icon className={`w-8 h-8 text-${feature.color}`} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="glass-strong rounded-2xl p-12 max-w-4xl mx-auto glow-green">
            <h3 className="text-3xl font-bold mb-6 text-primary text-glow-green">
              Our Mission
            </h3>
            <p className="text-lg text-foreground leading-relaxed">
              To create a sustainable agricultural revolution that leverages artificial intelligence, 
              IoT sensors, and climate data to empower farmers worldwide. We're not just adapting to 
              the future — we're <span className="text-secondary font-semibold">engineering it</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
