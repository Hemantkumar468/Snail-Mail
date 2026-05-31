"use client";

import { motion } from "framer-motion";
import { Mail, Heart, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full flex-grow flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-background">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-40 pointer-events-none">
          <motion.div 
            animate={{ 
              x: [0, 50, 0], 
              y: [0, 30, 0],
              rotate: [0, 10, 0] 
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"
          />
          <motion.div 
            animate={{ 
              x: [0, -40, 0], 
              y: [0, 50, 0],
              rotate: [0, -10, 0] 
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-40 -right-20 w-80 h-80 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"
          />
          <motion.div 
            animate={{ 
              x: [0, 30, 0], 
              y: [0, -40, 0],
              scale: [1, 1.1, 1] 
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-60"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent text-secondary text-sm font-medium tracking-widest uppercase mb-6 shadow-sm border border-white/50">
              Monthly Letters by Post
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6 leading-tight">
              Healing, Planning & <br className="hidden md:block"/> Creative Thinking
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Receive handcrafted, beautifully curated letters and planners delivered straight to your door each month. A gentle reminder to pause, reflect, and create.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-4 bg-secondary text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all w-full sm:w-auto">
                Subscribe Now
              </button>
              <button className="px-8 py-4 bg-white text-secondary rounded-full font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all border border-secondary/10 w-full sm:w-auto">
                Explore the Shop
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative z-10 border-t border-accent/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">What's Inside The Envelope?</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div 
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-background border border-accent shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-secondary mb-6">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-serif mb-3">Words of Healing</h3>
              <p className="text-foreground/70 leading-relaxed">
                Gentle affirmations and thoughtful prose designed to nurture your mental well-being and inspire self-compassion.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-background border border-accent shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-secondary mb-6">
                <Calendar size={28} />
              </div>
              <h3 className="text-xl font-serif mb-3">Monthly Planning</h3>
              <p className="text-foreground/70 leading-relaxed">
                Beautiful calendar inserts and habit trackers to help you organize your days with intention and grace.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center p-8 rounded-3xl bg-background border border-accent shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-secondary mb-6">
                <Mail size={28} />
              </div>
              <h3 className="text-xl font-serif mb-3">Creative Prompts</h3>
              <p className="text-foreground/70 leading-relaxed">
                Journaling prompts, printable art, and stationery surprises to spark your creativity and tactile joy.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
