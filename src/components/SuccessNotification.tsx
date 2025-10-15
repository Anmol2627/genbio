import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SuccessNotificationProps {
  show: boolean;
  generation: number;
  onClose: () => void;
}

export default function SuccessNotification({ show, generation, onClose }: SuccessNotificationProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGe77eeeTRAMUKfj8LZjHAY4ktfzy3ksBS1xxe/ekEELFF607++oVRQKRp/g8r5sIQUrgc7y2Yk2CBhnu+3nnk0QDFC');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
  }, [show]);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 300);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.3 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 1,
            }}
            className="bg-gradient-to-br from-organic-900/95 to-organic-800/95 backdrop-blur-lg rounded-2xl p-6 border-2 border-organic-400 shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 bg-organic-400 rounded-full blur-xl"
                />
                <CheckCircle size={48} className="text-organic-400 relative z-10" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Target Reached!</h3>
                <p className="text-organic-200">
                  Population converged in <span className="font-bold text-organic-400">{generation}</span> generations
                </p>
              </div>
              <button
                onClick={() => {
                  setVisible(false);
                  setTimeout(onClose, 300);
                }}
                className="ml-4 text-organic-300 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
