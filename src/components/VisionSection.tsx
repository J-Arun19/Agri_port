import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Zap, Globe, Target } from "lucide-react";

const VisionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timeline = [
    {
      icon: Target,
      phase: "Traditional Farming",
      description: "Resource-intensive, unpredictable yields, limited data insights",
      gradient: "from-muted to-muted-foreground",
    },
    {
      icon: Zap,
      phase: "Digital Transformation",
      description: "IoT sensors, basic automation, data collection beginning",
      gradient: "from-secondary to-primary",
    },
    {
      icon: TrendingUp,
      phase: "AI-Driven Intelligence",
      description: "Predictive analytics, smart decision-making, optimal resource usage",
      gradient: "from-primary to-accent",
    },
    {
      icon: Globe,
      phase: "Sustainable Ecosystem",
      description: "Carbon-neutral, regenerative agriculture, global food security",
      gradient: "from-accent to-primary",
    },
  ];

  return (
    <section id="vision" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary text-glow-green">Our</span> Vision
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The evolution from traditional farming to a fully sustainable AI-driven agricultural ecosystem
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-muted via-primary to-accent opacity-30 hidden md:block" />

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="flex items-start gap-8">
                    {/* Icon */}
                    <div className="shrink-0 relative z-10">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.gradient} flex items-center justify-center ${index === timeline.length - 1 ? 'glow-green-strong' : 'glow-green'}`}>
                        <item.icon className="w-8 h-8 text-background" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 group">
                      <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                        {item.phase}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-20 glass-strong rounded-2xl p-12 text-center glow-green-strong"
          >
            <h3 className="text-3xl font-bold mb-6 text-primary text-glow-green">
              The AgriVerse Future
            </h3>
            <p className="text-lg text-foreground leading-relaxed max-w-3xl mx-auto">
              By 2030, we envision a world where every farm is connected, intelligent, and sustainable. 
              Where AI predicts perfect harvest times, drones monitor crop health in real-time, and 
              farmers make data-driven decisions that maximize yield while minimizing environmental impact. 
              This isn't just agriculture—it's <span className="text-secondary font-semibold">agriculture reimagined</span>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
