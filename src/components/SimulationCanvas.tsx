import { useEffect, useRef } from 'react';
import { Individual } from '../types';

interface SimulationCanvasProps {
  population: Individual[];
  target: number[];
  bestIndividual: Individual | null;
}

export default function SimulationCanvas({ population, target, bestIndividual }: SimulationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.fillStyle = '#1a2332';
    ctx.fillRect(0, 0, rect.width, rect.height);

    const gridSize = Math.ceil(Math.sqrt(population.length));
    const cellSize = Math.min(rect.width / gridSize, rect.height / gridSize);
    const padding = 4;

    population.forEach((individual, index) => {
      const row = Math.floor(index / gridSize);
      const col = index % gridSize;
      const x = col * cellSize + padding;
      const y = row * cellSize + padding;
      const size = cellSize - padding * 2;

      const r = Math.floor(individual.genes[0]);
      const g = Math.floor(individual.genes[1]);
      const b = Math.floor(individual.genes[2]);

      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x, y, size, size);

      if (bestIndividual && individual === bestIndividual) {
        ctx.strokeStyle = '#00e667';
        ctx.lineWidth = 3;
        ctx.strokeRect(x - 2, y - 2, size + 4, size + 4);
      }

      const fitnessBarHeight = size * individual.fitness;
      ctx.fillStyle = 'rgba(0, 230, 103, 0.3)';
      ctx.fillRect(x, y + size - fitnessBarHeight, size, fitnessBarHeight);
    });

    const targetSize = 80;
    const targetX = rect.width - targetSize - 20;
    const targetY = 20;

    ctx.fillStyle = 'rgba(26, 35, 50, 0.9)';
    ctx.fillRect(targetX - 10, targetY - 10, targetSize + 20, targetSize + 40);

    const targetR = Math.floor(target[0]);
    const targetG = Math.floor(target[1]);
    const targetB = Math.floor(target[2]);

    ctx.fillStyle = `rgb(${targetR}, ${targetG}, ${targetB})`;
    ctx.fillRect(targetX, targetY, targetSize, targetSize);

    ctx.strokeStyle = '#1a89ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(targetX - 2, targetY - 2, targetSize + 4, targetSize + 4);

    ctx.fillStyle = '#ffffff';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TARGET', targetX + targetSize / 2, targetY + targetSize + 20);

  }, [population, target, bestIndividual]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full rounded-lg"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
