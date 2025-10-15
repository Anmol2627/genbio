import { motion } from 'framer-motion';
import { TrendingUp, Clock, Zap, Target, Download } from 'lucide-react';
import { Individual, FitnessData } from '../types';

interface StatsDashboardProps {
  population: Individual[];
  generation: number;
  bestFitness: number;
  averageFitness: number;
  fitnessHistory: FitnessData[];
  startTime: number | null;
  isRunning: boolean;
}

export default function StatsDashboard({
  population,
  generation,
  bestFitness,
  averageFitness,
  fitnessHistory,
  startTime,
  isRunning,
}: StatsDashboardProps) {
  const calculateDiversity = () => {
    if (population.length < 2) return 0;

    const avgGenes = population.reduce(
      (acc, ind) => {
        ind.genes.forEach((gene, i) => {
          acc[i] = (acc[i] || 0) + gene;
        });
        return acc;
      },
      [] as number[]
    ).map(sum => sum / population.length);

    const variance = population.reduce((acc, ind) => {
      return acc + ind.genes.reduce((sum, gene, i) => {
        return sum + Math.pow(gene - avgGenes[i], 2);
      }, 0);
    }, 0) / population.length;

    return Math.min((variance / 10000) * 100, 100);
  };

  const getConvergenceRate = () => {
    if (fitnessHistory.length < 10) return 0;
    const recent = fitnessHistory.slice(-10);
    const improvement = recent[recent.length - 1].bestFitness - recent[0].bestFitness;
    return improvement * 100;
  };

  const getElapsedTime = () => {
    if (!startTime) return '0:00';
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleExportData = () => {
    const data = {
      generation,
      population: population.map(ind => ({
        genes: ind.genes,
        fitness: ind.fitness,
      })),
      fitnessHistory,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ga-simulation-gen${generation}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const diversity = calculateDiversity();
  const convergenceRate = getConvergenceRate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Advanced Statistics</h3>
        <button
          onClick={handleExportData}
          className="flex items-center gap-2 px-3 py-2 bg-biolab-darker/50 hover:bg-biolab-darker text-neural-200 hover:text-white rounded-lg transition-all text-sm border border-neural-500/20"
        >
          <Download size={16} />
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-biolab-darker/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-neural-300 mb-2">
            <Target size={16} />
            <span className="text-xs">Diversity</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white">{diversity.toFixed(1)}%</p>
          </div>
          <div className="mt-2 bg-biolab-lighter rounded-full h-1.5 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-dna-500 to-dna-300 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${diversity}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div className="bg-biolab-darker/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-neural-300 mb-2">
            <TrendingUp size={16} />
            <span className="text-xs">Convergence</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white">
              {convergenceRate >= 0 ? '+' : ''}{convergenceRate.toFixed(2)}%
            </p>
          </div>
          <p className="text-xs text-neural-400 mt-1">Last 10 gen</p>
        </div>

        <div className="bg-biolab-darker/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-neural-300 mb-2">
            <Clock size={16} />
            <span className="text-xs">Elapsed Time</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white">{getElapsedTime()}</p>
          </div>
          <p className="text-xs text-neural-400 mt-1">{isRunning ? 'Running' : 'Paused'}</p>
        </div>

        <div className="bg-biolab-darker/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-neural-300 mb-2">
            <Zap size={16} />
            <span className="text-xs">Improvement</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white">
              {fitnessHistory.length > 0
                ? ((bestFitness - (fitnessHistory[0]?.bestFitness || 0)) * 100).toFixed(1)
                : 0}%
            </p>
          </div>
          <p className="text-xs text-neural-400 mt-1">From start</p>
        </div>
      </div>

      <div className="mt-4 bg-biolab-darker/50 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-white mb-3">Population Distribution</h4>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-xs text-neural-300 mb-1">
              <span>High Fitness (&gt;80%)</span>
              <span>{population.filter(ind => ind.fitness > 0.8).length}</span>
            </div>
            <div className="bg-biolab-lighter rounded-full h-2 overflow-hidden">
              <div
                className="bg-organic-500 h-full"
                style={{ width: `${(population.filter(ind => ind.fitness > 0.8).length / population.length) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-neural-300 mb-1">
              <span>Medium Fitness (50-80%)</span>
              <span>{population.filter(ind => ind.fitness > 0.5 && ind.fitness <= 0.8).length}</span>
            </div>
            <div className="bg-biolab-lighter rounded-full h-2 overflow-hidden">
              <div
                className="bg-neural-500 h-full"
                style={{ width: `${(population.filter(ind => ind.fitness > 0.5 && ind.fitness <= 0.8).length / population.length) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-neural-300 mb-1">
              <span>Low Fitness (&lt;50%)</span>
              <span>{population.filter(ind => ind.fitness <= 0.5).length}</span>
            </div>
            <div className="bg-biolab-lighter rounded-full h-2 overflow-hidden">
              <div
                className="bg-dna-500 h-full"
                style={{ width: `${(population.filter(ind => ind.fitness <= 0.5).length / population.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
