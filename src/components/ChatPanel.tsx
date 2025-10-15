import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m here to answer your questions about genetic algorithms, evolution, and computer science. Ask me anything!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'What is genetic drift?',
    'How does crossover work in AI?',
    'What is the fitness function?',
    'How are GAs used in real life?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    setTimeout(() => {
      const response = generateResponse(userMessage);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
    }, 1000);
  };

  const generateResponse = (question: string): string => {
    const q = question.toLowerCase();

    if (q.includes('genetic drift') || q.includes('drift')) {
      return 'Genetic drift is the random change in allele frequencies in a population over time. Unlike natural selection, which is deterministic, genetic drift is a stochastic process that can cause random genes to become more or less common regardless of their fitness advantage.';
    }

    if (q.includes('crossover') || q.includes('recombination')) {
      return 'Crossover (also called recombination) is a genetic operator that combines the genetic information from two parent solutions to create offspring. It typically works by selecting a crossover point and swapping genetic material between parents, allowing beneficial traits from both parents to be inherited by offspring.';
    }

    if (q.includes('fitness function') || q.includes('fitness')) {
      return 'The fitness function is a mathematical formula that evaluates how well a solution solves the problem at hand. It assigns a numerical score to each individual in the population. Higher fitness scores indicate better solutions, and individuals with higher fitness are more likely to be selected for reproduction.';
    }

    if (q.includes('mutation')) {
      return 'Mutation is a genetic operator that randomly modifies genes in an individual. It helps maintain genetic diversity in the population and allows the algorithm to explore new areas of the solution space. The mutation rate controls how frequently these random changes occur.';
    }

    if (q.includes('selection') || q.includes('select')) {
      return 'Selection is the process of choosing individuals from the current population to become parents for the next generation. Common selection methods include tournament selection (randomly choosing a subset and picking the best), roulette wheel selection (probability based on fitness), and rank selection.';
    }

    if (q.includes('real') || q.includes('application') || q.includes('use')) {
      return 'Genetic algorithms are used in many real-world applications: optimizing drug molecules in pharmaceutical research, predicting protein folding structures, designing aircraft and spacecraft, optimizing financial portfolios, solving complex scheduling problems, evolving neural network architectures, and much more!';
    }

    if (q.includes('darwin') || q.includes('evolution')) {
      return 'Genetic algorithms are directly inspired by Charles Darwin\'s theory of evolution by natural selection. They mimic the process of natural evolution: populations evolve over generations, fitter individuals have better chances of reproducing, offspring inherit traits from parents, and random mutations introduce variation.';
    }

    return 'That\'s an interesting question! Genetic algorithms use principles from natural evolution - selection, crossover, and mutation - to solve complex optimization problems. They work by evolving a population of candidate solutions over multiple generations, with fitter individuals more likely to pass their genes to offspring.';
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <section id="chat" className="py-20 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          AI Assistant
        </h2>
        <p className="text-xl text-neural-200">
          Ask questions about genetic algorithms, evolution, and computer science
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-biolab-light/50 backdrop-blur-lg rounded-2xl border border-neural-500/20 overflow-hidden"
      >
        <div className="h-[500px] overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-neural flex items-center justify-center">
                    <Bot size={18} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-neural-600 text-white'
                      : 'bg-biolab-darker/50 text-neural-100'
                  }`}
                >
                  <p className="leading-relaxed">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-organic-600 flex items-center justify-center">
                    <User size={18} className="text-white" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-neural flex items-center justify-center">
                <Bot size={18} className="text-white" />
              </div>
              <div className="bg-biolab-darker/50 p-4 rounded-2xl">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-neural-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-neural-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-neural-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="px-6 pb-4">
            <p className="text-sm text-neural-300 mb-2">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => handleSuggestedQuestion(question)}
                  className="text-sm px-3 py-2 bg-biolab-darker/50 hover:bg-biolab-darker text-neural-200 hover:text-white rounded-lg transition-all border border-neural-500/20"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="p-4 border-t border-neural-500/20">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question..."
              className="flex-1 bg-biolab-darker/50 text-white placeholder-neural-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-neural-500 border border-neural-500/20"
            />
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-gradient-neural hover:opacity-90 disabled:opacity-50 text-white font-semibold rounded-lg transition-opacity flex items-center gap-2"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
