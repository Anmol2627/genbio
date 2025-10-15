import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { TextIndividual } from '../types';
import {
  createTextIndividual,
  evolveTextPopulation,
  calculateTextFitness,
} from '../lib/geneticAlgorithm';

export default function TextEvolution() {
  const [target] = useState('HELLO WORLD');
  const [population, setPopulation] = useState<TextIndividual[]>([]);
  const [generation, setGeneration] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mutationRate, setMutationRate] = useState(0.05);
  const [best, setBest] = useState<TextIndividual | null>(null);

  useEffect(() => {
    initializePopulation();
  }, []);

  const initializePopulation = () => {
    const newPop = Array.from({ length: 100 }, () => createTextIndividual(target));
    setPopulation(newPop);
    setGeneration(0);
    setBest(newPop[0]);
  };

  useEffect(() => {
    if (!isRunning || !population.length) return;

    const interval = setInterval(() => {
      setPopulation((prev) => {
        const evolved = evolveTextPopulation(prev, target, mutationRate);
        const best = evolved.reduce((a, b) => (a.fitness > b.fitness ? a : b));
        setBest(best);

        if (best.fitness >= 0.99) {
          setIsRunning(false);
        }

        return evolved;
      });
      setGeneration((g) => g + 1);
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, population, target, mutationRate]);

  const handleReset = () => {
    setIsRunning(false);
    initializePopulation();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20"
    >
      <h3 className="text-2xl font-bold text-white mb-4">Text Evolution Simulator</h3>
      <p className="text-neural-200 mb-6">
        Watch as random text evolves toward the target phrase through selection, crossover, and mutation
      </p>

      <div className="bg-biolab-darker/50 rounded-lg p-6 mb-6">
        <div className="mb-4">
          <p className="text-sm text-neural-300 mb-2">Target:</p>
          <p className="text-3xl font-mono font-bold text-dna-400">{target}</p>
        </div>

        <div className="mb-4">
          <p className="text-sm text-neural-300 mb-2">Best Individual:</p>
          <div className="text-3xl font-mono font-bold flex gap-1">
            {best?.text.split('').map((char, i) => (
              <span
                key={i}
                className={char === target[i] ? 'text-organic-400' : 'text-neural-400'}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-neural-300">Generation</p>
            <p className="text-2xl font-bold text-white">{generation}</p>
          </div>
          <div>
            <p className="text-sm text-neural-300">Fitness</p>
            <p className="text-2xl font-bold text-organic-400">
              {((best?.fitness || 0) * 100).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-neural-200 mb-2">
          Mutation Rate: <span className="text-white font-bold">{(mutationRate * 100).toFixed(0)}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="0.2"
          step="0.01"
          value={mutationRate}
          onChange={(e) => setMutationRate(parseFloat(e.target.value))}
          className="w-full h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-dna-400"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="flex-1 bg-gradient-neural hover:opacity-90 text-white font-semibold py-3 px-4 rounded-lg transition-opacity flex items-center justify-center gap-2"
        >
          {isRunning ? (
            <>
              <Pause size={20} />
              Pause
            </>
          ) : (
            <>
              <Play size={20} />
              Start
            </>
          )}
        </button>
        <button
          onClick={handleReset}
          className="bg-biolab-lighter hover:bg-biolab-lighter/80 text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center"
        >
          <RotateCcw size={20} />
        </button>
      </div>
    </motion.div>
  );
}
