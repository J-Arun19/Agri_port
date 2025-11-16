import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Rocket, Users, Lightbulb, Leaf } from "lucide-react";

const JoinSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted! We'll be in touch soon.");
    setFormData({ name: "", email: "", role: "", message: "" });
  };

  const reasons = [
    {
      icon: Rocket,
      title: "Pioneer Innovation",
      description: "Build revolutionary AgTech solutions",
    },
    {
      icon: Leaf,
      title: "Impact the Planet",
      description: "Create sustainable farming practices",
    },
    {
      icon: Users,
      title: "Collaborative Team",
      description: "Work with diverse, talented minds",
    },
    {
      icon: Lightbulb,
      title: "Learn & Grow",
      description: "Expand your skills in AI & Agriculture",
    },
  ];

  return (
    <section id="join" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background" />
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
      />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-accent text-glow-purple">Grow the Future</span> With Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Calling students, engineers, researchers, agriculturists, eco-innovators, and creators 
            to join our mission of revolutionizing agriculture for a sustainable tomorrow
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="glass-strong rounded-2xl p-8 glow-purple">
              <h3 className="text-2xl font-bold mb-6 text-accent">Why Join AgriVerse?</h3>
              <div className="space-y-6">
                {reasons.map((reason, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="p-3 rounded-xl bg-accent/10 shrink-0">
                      <reason.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {reason.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-8">
              <h4 className="font-semibold mb-4 text-foreground">We're looking for:</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Software Engineers & Data Scientists
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Agricultural Scientists & Researchers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  IoT & Hardware Engineers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Sustainability & Climate Experts
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 space-y-6 glow-green">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Full Name
                </label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="glass border-primary/30 focus:border-primary focus:glow-green transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Email Address
                </label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="glass border-primary/30 focus:border-primary focus:glow-green transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Role / Expertise
                </label>
                <Input
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g. Data Scientist, Agricultural Engineer"
                  className="glass border-primary/30 focus:border-primary focus:glow-green transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Why do you want to join?
                </label>
                <Textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your passion and vision..."
                  rows={4}
                  className="glass border-primary/30 focus:border-primary focus:glow-green transition-all resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full glow-green-strong bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Become a Collaborator
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;
