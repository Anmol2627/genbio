import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const scrollToSimulator = () => {
    const element = document.getElementById('simulator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Genetic Algorithm
            <br />
            <span className="bg-gradient-neural bg-clip-text text-transparent">
              Evolution in Action
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-neural-200 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Discover how nature's evolutionary principles inspire artificial intelligence.
            Watch algorithms evolve, learn, and adapt in real-time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={scrollToSimulator}
              className="px-8 py-4 bg-gradient-neural hover:opacity-90 text-white font-semibold rounded-lg transition-opacity text-lg"
            >
              Start Exploring
            </button>
            <a
              href="#learn"
              className="px-8 py-4 bg-biolab-light/50 backdrop-blur-lg hover:bg-biolab-light/70 text-white font-semibold rounded-lg transition-all border border-neural-500/20 text-lg"
            >
              Learn the Concepts
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex justify-center"
        >
          <motion.button
            onClick={scrollToSimulator}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-neural-400 hover:text-neural-300 transition-colors"
          >
            <ChevronDown size={40} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
