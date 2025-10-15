import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Gauge } from 'lucide-react';
import { GAParams } from '../types';

interface ControlPanelProps {
  params: GAParams;
  isRunning: boolean;
  generation: number;
  bestFitness: number;
  averageFitness: number;
  speed: number;
  onParamsChange: (params: Partial<GAParams>) => void;
  onToggleRunning: () => void;
  onReset: () => void;
  onStep: () => void;
  onSpeedChange: (speed: number) => void;
}

export default function ControlPanel({
  params,
  isRunning,
  generation,
  bestFitness,
  averageFitness,
  speed,
  onParamsChange,
  onToggleRunning,
  onReset,
  onStep,
  onSpeedChange,
}: ControlPanelProps) {
  const handleColorChange = (index: number, value: number) => {
    const newTarget = [...params.targetGenes];
    newTarget[index] = value;
    onParamsChange({ targetGenes: newTarget });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4">Parameters</h3>

          <div>
            <label className="block text-sm font-medium text-neural-200 mb-2">
              Target Color
            </label>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-16 h-16 rounded-lg border-2 border-neural-500"
                style={{
                  backgroundColor: `rgb(${params.targetGenes[0]}, ${params.targetGenes[1]}, ${params.targetGenes[2]})`,
                }}
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-red-400 w-6">R:</span>
                  <input
                    type="range"
                    min="0"
                    max="255"
                    value={params.targetGenes[0]}
                    onChange={(e) => handleColorChange(0, parseInt(e.target.value))}
                    className="flex-1 h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-red-500"
                  />
                  <span className="text-xs text-white w-8">{Math.floor(params.targetGenes[0])}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-400 w-6">G:</span>
                  <input
                    type="range"
                    min="0"
                    max="255"
                    value={params.targetGenes[1]}
                    onChange={(e) => handleColorChange(1, parseInt(e.target.value))}
                    className="flex-1 h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-green-500"
                  />
                  <span className="text-xs text-white w-8">{Math.floor(params.targetGenes[1])}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-blue-400 w-6">B:</span>
                  <input
                    type="range"
                    min="0"
                    max="255"
                    value={params.targetGenes[2]}
                    onChange={(e) => handleColorChange(2, parseInt(e.target.value))}
                    className="flex-1 h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <span className="text-xs text-white w-8">{Math.floor(params.targetGenes[2])}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neural-200 mb-2">
              Population Size: <span className="text-white font-bold">{params.populationSize}</span>
            </label>
            <input
              type="range"
              min="10"
              max="200"
              step="10"
              value={params.populationSize}
              onChange={(e) => onParamsChange({ populationSize: parseInt(e.target.value) })}
              className="w-full h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-neural-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neural-200 mb-2">
              Mutation Rate: <span className="text-white font-bold">{(params.mutationRate * 100).toFixed(0)}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={params.mutationRate}
              onChange={(e) => onParamsChange({ mutationRate: parseFloat(e.target.value) })}
              className="w-full h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-dna-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neural-200 mb-2">
              Max Generations: <span className="text-white font-bold">{params.maxGenerations}</span>
            </label>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={params.maxGenerations}
              onChange={(e) => onParamsChange({ maxGenerations: parseInt(e.target.value) })}
              className="w-full h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-organic-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neural-200 mb-2 flex items-center gap-2">
              <Gauge size={16} />
              Speed: <span className="text-white font-bold">{speed}x</span>
            </label>
            <input
              type="range"
              min="0.25"
              max="4"
              step="0.25"
              value={speed}
              onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
              className="w-full h-2 bg-biolab-lighter rounded-lg appearance-none cursor-pointer accent-organic-400"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4">Statistics</h3>

          <div className="bg-biolab-darker/50 rounded-lg p-4 space-y-3">
            <div>
              <p className="text-sm text-neural-200">Current Generation</p>
              <p className="text-2xl font-bold text-white">{generation}</p>
            </div>

            <div>
              <p className="text-sm text-neural-200">Best Fitness</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-biolab-lighter rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-organic-500 to-organic-300 h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${bestFitness * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <span className="text-lg font-bold text-organic-400 min-w-[60px]">
                  {(bestFitness * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-neural-200">Average Fitness</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-biolab-lighter rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-neural-500 to-neural-300 h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${averageFitness * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <span className="text-lg font-bold text-neural-400 min-w-[60px]">
                  {(averageFitness * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onToggleRunning}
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
              onClick={onStep}
              disabled={isRunning}
              className="bg-biolab-lighter hover:bg-biolab-lighter/80 disabled:opacity-30 text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center"
            >
              <SkipForward size={20} />
            </button>

            <button
              onClick={onReset}
              className="bg-biolab-lighter hover:bg-biolab-lighter/80 text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
