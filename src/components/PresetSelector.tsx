import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, FolderOpen, X, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { GAParams } from '../types';

interface Preset {
  id: string;
  name: string;
  description: string;
  population_size: number;
  mutation_rate: number;
  max_generations: number;
  target_genes: number[];
  views: number;
}

interface PresetSelectorProps {
  currentParams: GAParams;
  onLoadPreset: (params: GAParams) => void;
}

export default function PresetSelector({ currentParams, onLoadPreset }: PresetSelectorProps) {
  const [presets, setPresets] = useState<Preset[]>([]);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showLoadDialog, setShowLoadDialog] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [presetDescription, setPresetDescription] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadPresets();
  }, []);

  const loadPresets = async () => {
    const { data, error } = await supabase
      .from('simulation_presets')
      .select('*')
      .order('views', { ascending: false });

    if (!error && data) {
      setPresets(data);
    }
  };

  const handleSavePreset = async () => {
    if (!presetName.trim()) return;

    const { error } = await supabase
      .from('simulation_presets')
      .insert({
        name: presetName,
        description: presetDescription,
        population_size: currentParams.populationSize,
        mutation_rate: currentParams.mutationRate,
        max_generations: currentParams.maxGenerations,
        target_genes: currentParams.targetGenes,
      });

    if (!error) {
      setSaveSuccess(true);
      setTimeout(() => {
        setShowSaveDialog(false);
        setSaveSuccess(false);
        setPresetName('');
        setPresetDescription('');
      }, 1500);
      loadPresets();
    }
  };

  const handleLoadPreset = async (preset: Preset) => {
    await supabase
      .from('simulation_presets')
      .update({ views: preset.views + 1 })
      .eq('id', preset.id);

    onLoadPreset({
      populationSize: preset.population_size,
      mutationRate: preset.mutation_rate,
      maxGenerations: preset.max_generations,
      targetGenes: preset.target_genes,
    });

    setShowLoadDialog(false);
    loadPresets();
  };

  return (
    <>
      <div className="flex gap-2">
        <button
          onClick={() => setShowLoadDialog(true)}
          className="flex-1 bg-biolab-light/50 hover:bg-biolab-light/70 text-white font-semibold py-3 px-4 rounded-lg transition-all border border-neural-500/20 flex items-center justify-center gap-2"
        >
          <FolderOpen size={20} />
          Load Preset
        </button>
        <button
          onClick={() => setShowSaveDialog(true)}
          className="flex-1 bg-biolab-light/50 hover:bg-biolab-light/70 text-white font-semibold py-3 px-4 rounded-lg transition-all border border-neural-500/20 flex items-center justify-center gap-2"
        >
          <Save size={20} />
          Save Preset
        </button>
      </div>

      <AnimatePresence>
        {showLoadDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowLoadDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-biolab-light rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-neural-500/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Load Preset</h3>
                <button
                  onClick={() => setShowLoadDialog(false)}
                  className="text-neural-300 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-3">
                {presets.map((preset) => (
                  <motion.button
                    key={preset.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleLoadPreset(preset)}
                    className="w-full bg-biolab-darker/50 hover:bg-biolab-darker p-4 rounded-lg text-left transition-all border border-neural-500/20 hover:border-neural-400/40"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-semibold text-white">{preset.name}</h4>
                      <div
                        className="w-8 h-8 rounded border border-neural-500"
                        style={{
                          backgroundColor: `rgb(${preset.target_genes[0]}, ${preset.target_genes[1]}, ${preset.target_genes[2]})`,
                        }}
                      />
                    </div>
                    <p className="text-sm text-neural-300 mb-2">{preset.description}</p>
                    <div className="flex gap-4 text-xs text-neural-400">
                      <span>Pop: {preset.population_size}</span>
                      <span>Mutation: {(preset.mutation_rate * 100).toFixed(0)}%</span>
                      <span>Max Gen: {preset.max_generations}</span>
                      <span>Views: {preset.views}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {showSaveDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => !saveSuccess && setShowSaveDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-biolab-light rounded-2xl p-6 max-w-md w-full border border-neural-500/20"
              onClick={(e) => e.stopPropagation()}
            >
              {!saveSuccess ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-white">Save Preset</h3>
                    <button
                      onClick={() => setShowSaveDialog(false)}
                      className="text-neural-300 hover:text-white transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neural-200 mb-2">
                        Preset Name
                      </label>
                      <input
                        type="text"
                        value={presetName}
                        onChange={(e) => setPresetName(e.target.value)}
                        placeholder="e.g., Fast Evolution"
                        className="w-full bg-biolab-darker/50 text-white placeholder-neural-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-neural-500 border border-neural-500/20"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neural-200 mb-2">
                        Description (Optional)
                      </label>
                      <textarea
                        value={presetDescription}
                        onChange={(e) => setPresetDescription(e.target.value)}
                        placeholder="Describe what makes this preset interesting..."
                        rows={3}
                        className="w-full bg-biolab-darker/50 text-white placeholder-neural-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-neural-500 border border-neural-500/20 resize-none"
                      />
                    </div>

                    <div className="bg-biolab-darker/50 rounded-lg p-4">
                      <p className="text-sm text-neural-300 mb-2">Current Settings:</p>
                      <div className="grid grid-cols-2 gap-2 text-xs text-neural-200">
                        <span>Population: {currentParams.populationSize}</span>
                        <span>Mutation: {(currentParams.mutationRate * 100).toFixed(0)}%</span>
                        <span>Max Gen: {currentParams.maxGenerations}</span>
                        <div className="flex items-center gap-2">
                          <span>Target:</span>
                          <div
                            className="w-6 h-6 rounded border border-neural-500"
                            style={{
                              backgroundColor: `rgb(${currentParams.targetGenes[0]}, ${currentParams.targetGenes[1]}, ${currentParams.targetGenes[2]})`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleSavePreset}
                      disabled={!presetName.trim()}
                      className="w-full bg-gradient-neural hover:opacity-90 disabled:opacity-50 text-white font-semibold py-3 px-4 rounded-lg transition-opacity flex items-center justify-center gap-2"
                    >
                      <Save size={20} />
                      Save Preset
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="inline-flex p-4 rounded-full bg-organic-500/20 mb-4">
                    <Check size={48} className="text-organic-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Preset Saved!</h3>
                  <p className="text-neural-300">Your preset has been saved successfully.</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
