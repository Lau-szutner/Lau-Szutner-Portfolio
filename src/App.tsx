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
    <div
      className="app-root min-h-screen flex flex-col selection:bg-[var(--tint)] selection:text-black"
      style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-base)' }}
    >
      <Navbar />
      <main className="flex-1 w-full flex flex-col items-center">
        <Header />
        <Skills />
        <Projects />
        <AboutMe />
        <GitHubStats />
        <ContacMe />
      </main>
      <footer
        className="w-full py-6 text-center text-sm border-t"
        style={{ borderColor: 'var(--border-base)', color: 'var(--text-muted)' }}
      >
        <p>© {new Date().getFullYear()} Lautaro Fernández Szutner. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
