export interface Individual {
  genes: number[];
  fitness: number;
}

export interface GAParams {
  populationSize: number;
  mutationRate: number;
  maxGenerations: number;
  targetGenes: number[];
}

export interface SimulationState {
  generation: number;
  population: Individual[];
  bestIndividual: Individual;
  averageFitness: number;
  isRunning: boolean;
  fitnessHistory: FitnessData[];
}

export interface FitnessData {
  generation: number;
  averageFitness: number;
  bestFitness: number;
}

export interface TextIndividual {
  text: string;
  fitness: number;
}
