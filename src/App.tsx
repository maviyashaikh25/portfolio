import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/cursor/CustomCursor';
import { TextPreloader } from './components/ui/TextPreloader';
import { Navbar } from './components/nav/Navbar';
import { ResumeChatbot } from './components/chat/ResumeChatbot';
import { Hero } from './sections/Hero';
import { IntroAbout } from './sections/IntroAbout';
import { Services } from './sections/Services';
import { Projects } from './sections/Projects';
import { Architecture } from './sections/Architecture';
import { TechStack } from './sections/TechStack';
import { Stats } from './sections/Stats';
import { Experience } from './sections/Experience';
import { Research } from './sections/Research';
import { AboutEditorial } from './sections/AboutEditorial';
import { Contact } from './sections/Contact';

export function App() {
  // Initialize Lenis smooth scroll engine
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#F5F5F3] text-[#111111] overflow-x-hidden selection:bg-[#111111] selection:text-[#F5F5F3] cursor-hide">
      {/* Interactive Text Loading Screen */}
      <TextPreloader />

      {/* Custom Spring Cursor */}
      <CustomCursor />

      {/* Global Navigation Header */}
      <Navbar />

      {/* Main Page Sections */}
      <main>
        <Hero />
        <IntroAbout />
        <Services />
        <Projects />
        <Architecture />
        <TechStack />
        <Stats />
        <Experience />
        <Research />
        <AboutEditorial />
      </main>

      {/* Cinematic Footer & Contact */}
      <Contact />

      {/* Glassmorphic AI Resume Chatbot */}
      <ResumeChatbot />
    </div>
  );
}

export default App;
