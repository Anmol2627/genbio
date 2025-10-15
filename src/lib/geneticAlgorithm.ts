import { Individual, TextIndividual } from '../types';

export function calculateFitness(genes: number[], target: number[]): number {
  let fitness = 0;
  for (let i = 0; i < genes.length; i++) {
    fitness += Math.abs(genes[i] - target[i]);
  }
  return 1 / (1 + fitness);
}

export function createIndividual(geneLength: number, target: number[]): Individual {
  const genes = Array.from({ length: geneLength }, () => Math.random() * 255);
  return {
    genes,
    fitness: calculateFitness(genes, target),
  };
}

export function createPopulation(size: number, geneLength: number, target: number[]): Individual[] {
  return Array.from({ length: size }, () => createIndividual(geneLength, target));
}

export function selectParent(population: Individual[]): Individual {
  const tournamentSize = 5;
  let best = population[Math.floor(Math.random() * population.length)];

  for (let i = 1; i < tournamentSize; i++) {
    const competitor = population[Math.floor(Math.random() * population.length)];
    if (competitor.fitness > best.fitness) {
      best = competitor;
    }
  }

  return best;
}

export function crossover(parent1: Individual, parent2: Individual): Individual {
  const crossoverPoint = Math.floor(Math.random() * parent1.genes.length);
  const childGenes = [
    ...parent1.genes.slice(0, crossoverPoint),
    ...parent2.genes.slice(crossoverPoint),
  ];

  return {
    genes: childGenes,
    fitness: 0,
  };
}

export function mutate(individual: Individual, mutationRate: number): Individual {
  const mutatedGenes = individual.genes.map((gene) => {
    if (Math.random() < mutationRate) {
      return Math.random() * 255;
    }
    return gene;
  });

  return {
    genes: mutatedGenes,
    fitness: individual.fitness,
  };
}

export function evolvePopulation(
  population: Individual[],
  target: number[],
  mutationRate: number
): Individual[] {
  const newPopulation: Individual[] = [];

  const elite = [...population].sort((a, b) => b.fitness - a.fitness).slice(0, 2);
  newPopulation.push(...elite);

  while (newPopulation.length < population.length) {
    const parent1 = selectParent(population);
    const parent2 = selectParent(population);
    let child = crossover(parent1, parent2);
    child = mutate(child, mutationRate);
    child.fitness = calculateFitness(child.genes, target);
    newPopulation.push(child);
  }

  return newPopulation;
}

export function getBestIndividual(population: Individual[]): Individual {
  return population.reduce((best, current) =>
    current.fitness > best.fitness ? current : best
  );
}

export function getAverageFitness(population: Individual[]): number {
  const sum = population.reduce((acc, ind) => acc + ind.fitness, 0);
  return sum / population.length;
}

export function calculateTextFitness(text: string, target: string): number {
  let matches = 0;
  for (let i = 0; i < Math.min(text.length, target.length); i++) {
    if (text[i] === target[i]) {
      matches++;
    }
  }
  return matches / target.length;
}

export function createTextIndividual(target: string): TextIndividual {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ ';
  const text = Array.from({ length: target.length }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('');

  return {
    text,
    fitness: calculateTextFitness(text, target),
  };
}

export function mutateText(text: string, mutationRate: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ ';
  return text
    .split('')
    .map((char) => {
      if (Math.random() < mutationRate) {
        return chars[Math.floor(Math.random() * chars.length)];
      }
      return char;
    })
    .join('');
}

export function crossoverText(parent1: string, parent2: string): string {
  const crossoverPoint = Math.floor(Math.random() * parent1.length);
  return parent1.slice(0, crossoverPoint) + parent2.slice(crossoverPoint);
}

export function evolveTextPopulation(
  population: TextIndividual[],
  target: string,
  mutationRate: number
): TextIndividual[] {
  const newPopulation: TextIndividual[] = [];

  const sorted = [...population].sort((a, b) => b.fitness - a.fitness);
  newPopulation.push(sorted[0], sorted[1]);

  while (newPopulation.length < population.length) {
    const parent1 = sorted[Math.floor(Math.random() * 10)];
    const parent2 = sorted[Math.floor(Math.random() * 10)];

    let childText = crossoverText(parent1.text, parent2.text);
    childText = mutateText(childText, mutationRate);

    newPopulation.push({
      text: childText,
      fitness: calculateTextFitness(childText, target),
    });
  }

  return newPopulation;
}
