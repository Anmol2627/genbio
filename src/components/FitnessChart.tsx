import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FitnessData } from '../types';

interface FitnessChartProps {
  data: FitnessData[];
}

export default function FitnessChart({ data }: FitnessChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl p-6 border border-neural-500/20"
    >
      <h3 className="text-lg font-semibold text-white mb-4">Fitness Evolution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3647" />
          <XAxis
            dataKey="generation"
            stroke="#80bdff"
            label={{ value: 'Generation', position: 'insideBottom', offset: -5, fill: '#80bdff' }}
          />
          <YAxis
            stroke="#80bdff"
            label={{ value: 'Fitness', angle: -90, position: 'insideLeft', fill: '#80bdff' }}
            domain={[0, 1]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a2332',
              border: '1px solid #1a89ff',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value: number) => (value * 100).toFixed(2) + '%'}
          />
          <Legend
            wrapperStyle={{ color: '#fff' }}
            iconType="line"
          />
          <Line
            type="monotone"
            dataKey="bestFitness"
            stroke="#00e667"
            strokeWidth={2}
            dot={false}
            name="Best Fitness"
          />
          <Line
            type="monotone"
            dataKey="averageFitness"
            stroke="#1a89ff"
            strokeWidth={2}
            dot={false}
            name="Average Fitness"
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
