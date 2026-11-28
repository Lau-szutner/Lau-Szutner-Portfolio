import './App.css';
import Navbar from './components/header/Navbar';
import Header from './components/header/Header';
import Projects from './components/projects/Projects';
import AboutMe from './components/about/AboutMe';
import GitHubStats from './components/githubStats/GitHubStats';
import ContacMe from './components/contactMe/ContacMe';
import Skills from './components/skills/Skills';

function App() {
  return (
    <div className="min-h-screen bg-[#141414] text-white flex flex-col selection:bg-[var(--tint)] selection:text-black">
      <Navbar />
      <main className="flex-1 w-full flex flex-col items-center">
        <Header />
        <Skills />
        <Projects />
        <AboutMe />
        <GitHubStats />
        <ContacMe />
      </main>
      <footer className="w-full border-t border-neutral-800 py-6 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Lautaro Fernández Szutner. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
