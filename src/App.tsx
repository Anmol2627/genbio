import DNABackground from './components/DNABackground';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SimulatorSection from './components/SimulatorSection';
import LearnSection from './components/LearnSection';
import ApplicationsSection from './components/ApplicationsSection';
import ChatPanel from './components/ChatPanel';

function App() {
  return (
    <div className="min-h-screen text-white">
      <DNABackground />
      <Header />
      <main>
        <HeroSection />
        <SimulatorSection />
        <LearnSection />
        <ApplicationsSection />
        <ChatPanel />
      </main>
      <footer className="py-8 px-4 text-center border-t border-neural-500/20">
        <p className="text-neural-300">
          Genetic Algorithm: Evolution in Action - An Interactive Educational Experience
        </p>
      </footer>
    </div>
  );
}

export default App;
