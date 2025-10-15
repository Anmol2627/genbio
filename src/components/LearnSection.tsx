import { motion } from 'framer-motion';
import { Shuffle, GitBranch, Zap, Target } from 'lucide-react';

const concepts = [
  {
    icon: Target,
    title: 'Selection',
    description: 'The process of choosing the fittest individuals from a population to become parents for the next generation. Like natural selection in nature, individuals with better fitness scores have higher chances of reproducing.',
    color: 'from-neural-500 to-neural-600',
  },
  {
    icon: GitBranch,
    title: 'Crossover',
    description: 'Combining genetic material from two parent individuals to create offspring. This mimics sexual reproduction, where children inherit traits from both parents, potentially combining the best characteristics of each.',
    color: 'from-dna-500 to-dna-600',
  },
  {
    icon: Zap,
    title: 'Mutation',
    description: 'Random changes to an individual\'s genes that introduce variation into the population. While most mutations may be harmful, some can lead to beneficial traits that improve fitness.',
    color: 'from-organic-500 to-organic-600',
  },
  {
    icon: Shuffle,
    title: 'Fitness Function',
    description: 'A mathematical measure of how well an individual solves the problem at hand. The fitness function guides evolution by determining which individuals are most likely to reproduce and pass on their genes.',
    color: 'from-neural-400 to-dna-500',
  },
];

export default function LearnSection() {
  return (
    <section id="learn" className="py-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          How Genetic Algorithms Work
        </h2>
        <p className="text-xl text-neural-200 max-w-3xl mx-auto">
          Learn the core concepts inspired by Darwin's theory of evolution and natural selection
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concepts.map((concept, index) => (
          <motion.div
            key={concept.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20 hover:border-neural-400/40 transition-all"
          >
            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${concept.color} mb-4`}>
              <concept.icon size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">{concept.title}</h3>
            <p className="text-neural-200 leading-relaxed">{concept.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 bg-gradient-to-br from-neural-900/50 to-dna-900/50 backdrop-blur-lg rounded-2xl p-8 border border-neural-500/20"
      >
        <h3 className="text-2xl font-bold text-white mb-4">The Evolution Process</h3>
        <div className="space-y-4 text-neural-200">
          <p className="leading-relaxed">
            Genetic algorithms follow an iterative process that mirrors biological evolution:
          </p>
          <ol className="space-y-3 list-decimal list-inside">
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Initialization:</span> Create a random population of potential solutions
            </li>
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Evaluation:</span> Measure the fitness of each individual using the fitness function
            </li>
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Selection:</span> Choose the fittest individuals to become parents
            </li>
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Crossover:</span> Combine parent genes to create offspring
            </li>
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Mutation:</span> Randomly modify some offspring genes to maintain diversity
            </li>
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Replacement:</span> Form a new generation and repeat until a solution is found
            </li>
          </ol>
        </div>
      </motion.div>
    </section>
  );
}
