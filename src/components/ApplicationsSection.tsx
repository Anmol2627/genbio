import { motion } from 'framer-motion';
import { Pill, Atom, TrendingUp, Plane, Network, Cpu } from 'lucide-react';

const applications = [
  {
    icon: Pill,
    title: 'Drug Discovery',
    description: 'Optimizing molecular structures to find new pharmaceutical compounds with desired properties, significantly reducing the time and cost of drug development.',
    color: 'from-neural-500 to-neural-600',
  },
  {
    icon: Atom,
    title: 'Protein Folding',
    description: 'Predicting how proteins fold into their 3D structures, crucial for understanding diseases and developing new treatments.',
    color: 'from-dna-500 to-dna-600',
  },
  {
    icon: TrendingUp,
    title: 'Financial Trading',
    description: 'Evolving trading strategies and portfolio optimization algorithms that adapt to changing market conditions.',
    color: 'from-organic-500 to-organic-600',
  },
  {
    icon: Plane,
    title: 'Aerospace Design',
    description: 'Optimizing aircraft and spacecraft designs for better fuel efficiency, structural integrity, and performance.',
    color: 'from-neural-400 to-dna-500',
  },
  {
    icon: Network,
    title: 'Network Optimization',
    description: 'Designing efficient telecommunications networks and solving complex routing problems in logistics and delivery systems.',
    color: 'from-dna-400 to-organic-500',
  },
  {
    icon: Cpu,
    title: 'Neural Architecture Search',
    description: 'Automatically discovering optimal neural network architectures for machine learning tasks, advancing AI capabilities.',
    color: 'from-organic-400 to-neural-500',
  },
];

export default function ApplicationsSection() {
  return (
    <section id="applications" className="py-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Real-World Applications
        </h2>
        <p className="text-xl text-neural-200 max-w-3xl mx-auto">
          Genetic algorithms are powering breakthroughs across diverse fields, from medicine to aerospace
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app, index) => (
          <motion.div
            key={app.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20 hover:border-neural-400/40 transition-all cursor-pointer group"
          >
            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${app.color} mb-4 group-hover:scale-110 transition-transform`}>
              <app.icon size={28} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{app.title}</h3>
            <p className="text-neural-200 leading-relaxed">{app.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 bg-gradient-to-br from-neural-900/50 to-dna-900/50 backdrop-blur-lg rounded-2xl p-8 border border-neural-500/20 text-center"
      >
        <h3 className="text-2xl font-bold text-white mb-4">Beyond These Examples</h3>
        <p className="text-neural-200 leading-relaxed max-w-3xl mx-auto">
          Genetic algorithms are also used in game AI, music composition, image processing, scheduling optimization,
          robotics control, and countless other domains where complex problems require innovative solutions.
          The beauty of GAs lies in their versatility and ability to find good solutions where traditional
          algorithms struggle.
        </p>
      </motion.div>
    </section>
  );
}
