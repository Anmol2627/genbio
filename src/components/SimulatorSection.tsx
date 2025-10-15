import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SimulationCanvas from './SimulationCanvas';
import ControlPanel from './ControlPanel';
import FitnessChart from './FitnessChart';
import TextEvolution from './TextEvolution';
import PresetSelector from './PresetSelector';
import StatsDashboard from './StatsDashboard';
import SuccessNotification from './SuccessNotification';
import KeyboardShortcutsHelp from './KeyboardShortcutsHelp';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { GAParams, Individual, FitnessData } from '../types';
import {
  createPopulation,
  evolvePopulation,
  getBestIndividual,
  getAverageFitness,
} from '../lib/geneticAlgorithm';

export default function SimulatorSection() {
  const [params, setParams] = useState<GAParams>({
    populationSize: 100,
    mutationRate: 0.05,
    maxGenerations: 500,
    targetGenes: [200, 50, 150],
  });

  const [population, setPopulation] = useState<Individual[]>([]);
  const [generation, setGeneration] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [fitnessHistory, setFitnessHistory] = useState<FitnessData[]>([]);
  const [bestIndividual, setBestIndividual] = useState<Individual | null>(null);
  const [speed, setSpeed] = useState(1);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    initializePopulation();
  }, []);

  const initializePopulation = () => {
    const newPop = createPopulation(params.populationSize, 3, params.targetGenes);
    setPopulation(newPop);
    setGeneration(0);
    setFitnessHistory([]);
    setBestIndividual(getBestIndividual(newPop));
    setStartTime(null);
    setShowSuccess(false);
  };

  useEffect(() => {
    if (population.length > 0) {
      const best = getBestIndividual(population);
      const avg = getAverageFitness(population);
      setBestIndividual(best);

      setFitnessHistory((prev) => {
        const newData = {
          generation,
          bestFitness: best.fitness,
          averageFitness: avg,
        };

        if (prev.length > 100) {
          return [...prev.slice(1), newData];
        }
        return [...prev, newData];
      });
    }
  }, [population, generation]);

  useEffect(() => {
    if (!isRunning || population.length === 0) return;

    if (!startTime) {
      setStartTime(Date.now());
    }

    const interval = setInterval(() => {
      setPopulation((prev) => {
        const evolved = evolvePopulation(prev, params.targetGenes, params.mutationRate);
        const best = getBestIndividual(evolved);

        if (best.fitness >= 0.99) {
          setIsRunning(false);
          setShowSuccess(true);
        }

        return evolved;
      });

      setGeneration((g) => {
        if (g >= params.maxGenerations - 1) {
          setIsRunning(false);
          return g;
        }
        return g + 1;
      });
    }, 100 / speed);

    return () => clearInterval(interval);
  }, [isRunning, params, population.length, speed, startTime]);

  const handleParamsChange = (newParams: Partial<GAParams>) => {
    setParams((prev) => {
      const updated = { ...prev, ...newParams };

      if (newParams.populationSize && newParams.populationSize !== prev.populationSize) {
        const newPop = createPopulation(updated.populationSize, 3, updated.targetGenes);
        setPopulation(newPop);
        setGeneration(0);
        setFitnessHistory([]);
      }

      return updated;
    });
  };

  const handleReset = () => {
    setIsRunning(false);
    initializePopulation();
  };

  const handleStep = () => {
    if (generation < params.maxGenerations) {
      const evolved = evolvePopulation(population, params.targetGenes, params.mutationRate);
      setPopulation(evolved);
      setGeneration((g) => g + 1);
    }
  };

  const handleLoadPreset = (presetParams: GAParams) => {
    setIsRunning(false);
    setParams(presetParams);
    const newPop = createPopulation(presetParams.populationSize, 3, presetParams.targetGenes);
    setPopulation(newPop);
    setGeneration(0);
    setFitnessHistory([]);
    setBestIndividual(getBestIndividual(newPop));
    setStartTime(null);
  };

  useKeyboardShortcuts({
    onTogglePlay: () => setIsRunning(!isRunning),
    onReset: handleReset,
    onStep: handleStep,
  });

  return (
    <section id="simulator" className="py-20 px-4 max-w-7xl mx-auto">
      <SuccessNotification
        show={showSuccess}
        generation={generation}
        onClose={() => setShowSuccess(false)}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Interactive Genetic Algorithm Simulator
        </h2>
        <p className="text-xl text-neural-200 max-w-3xl mx-auto">
          Watch a population of colored squares evolve toward a target color through natural selection
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20 h-[600px]"
        >
          <SimulationCanvas
            population={population}
            target={params.targetGenes}
            bestIndividual={bestIndividual}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20">
            <h3 className="text-lg font-semibold text-white mb-3">How to Use</h3>
            <ul className="text-sm text-neural-200 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-organic-400 font-bold">1.</span>
                <span>Adjust parameters using the sliders below</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-organic-400 font-bold">2.</span>
                <span>Click "Start" to begin the evolution process</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-organic-400 font-bold">3.</span>
                <span>Watch as the population evolves toward the target color</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-organic-400 font-bold">4.</span>
                <span>The best individual is highlighted with a green border</span>
              </li>
            </ul>
          </div>

          <div className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20">
            <h3 className="text-lg font-semibold text-white mb-3">Legend</h3>
            <div className="space-y-2 text-sm text-neural-200">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-organic-500 rounded"></div>
                <span>Green bar = Fitness level</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-organic-500 rounded"></div>
                <span>Green border = Best individual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-neural-500 rounded"></div>
                <span>Blue border = Target color</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ControlPanel
        params={params}
        isRunning={isRunning}
        generation={generation}
        bestFitness={bestIndividual?.fitness || 0}
        averageFitness={population.length > 0 ? getAverageFitness(population) : 0}
        speed={speed}
        onParamsChange={handleParamsChange}
        onToggleRunning={() => setIsRunning(!isRunning)}
        onReset={handleReset}
        onStep={handleStep}
        onSpeedChange={setSpeed}
      />

      <div className="mt-6">
        <PresetSelector currentParams={params} onLoadPreset={handleLoadPreset} />
      </div>

      <div className="mt-6">
        <StatsDashboard
          population={population}
          generation={generation}
          bestFitness={bestIndividual?.fitness || 0}
          averageFitness={population.length > 0 ? getAverageFitness(population) : 0}
          fitnessHistory={fitnessHistory}
          startTime={startTime}
          isRunning={isRunning}
        />
      </div>

      <div className="mt-6">
        <FitnessChart data={fitnessHistory} />
      </div>

      <div className="mt-6">
        <TextEvolution />
      </div>

      <KeyboardShortcutsHelp />
    </section>
  );
}
