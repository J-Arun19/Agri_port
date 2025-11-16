import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Github, Mail } from "lucide-react";

const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const team = [
    { name: "V Puneeth Mittal", role: "Founder and CEO", image: "/pu.jpg" },
    { name: "Sri Vidhya Alapati", role: "Co Founder  and COO", image: "/vidya.jpg" },
    { name: "Ududala Neela", role: "CTO" },
    { name: "J Arun Kumar", role: "Software Developer",image: "/arun.jpg" },
    { name: "Rishi U", role: "Iot and automation engineer", image: "/she.jpg" },
    { name: "Vittal", role: "Iot and automation engineer" },
    { name: "Vaishnav Lakshmi Narayan K", role: "Supply Chain Head, Iot and automation engineer", image : "/vai.jpg" },
    { name: "S Vijay", role: "Supply Chain Head", image: "/vijay.jpg" },
    { name: "Tanmay K", role: "Marketing and sales", image: "/tan.jpg"},
    { name: "Gagan Deep S", role: "Marketing and sales, Software Developer ",image : "/gd.jpg"},
    { name: "T. Bhoomika", role: "Finance", image: "/bhh.jpg" },
    { name: "Arpitha", role: "Finance", image: "/arp.jpg"},
    { name: "S. Chinni Naga Renuka", role: "Field agents", image: "/chi.jpg" },
  ];

  const colors = ["primary", "secondary", "accent"];

  return (
    <section id="team" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary text-glow-green">Core</span> Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the visionaries building the future of sustainable agriculture
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {team.map((member, index) => {
            const colorClass = colors[index % colors.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-8 hover:glass-strong hover:glow-green transition-all duration-300 group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-${colorClass} to-${colorClass}/50 flex items-center justify-center mb-6 group-hover:glow-${colorClass === 'primary' ? 'green' : colorClass === 'secondary' ? 'cyan' : 'purple'} transition-all overflow-hidden`}>
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-foreground">
                        {member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {member.role}
                  </p>

                  <div className="flex gap-4">
                    <button className="p-2 rounded-lg glass hover:glass-strong hover:text-primary transition-all">
                      <Linkedin size={18} />
                    </button>
                    <button className="p-2 rounded-lg glass hover:glass-strong hover:text-secondary transition-all">
                      <Github size={18} />
                    </button>
                    <button className="p-2 rounded-lg glass hover:glass-strong hover:text-accent transition-all">
                      <Mail size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-muted-foreground">
            Plus an incredible advisory board of agriculturists, climate scientists, and tech innovators
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
