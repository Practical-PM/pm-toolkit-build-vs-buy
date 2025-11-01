import { useState, useEffect } from 'react';
import BuildVsBuyGrid from './components/BuildVsBuyGrid';
import DomainModal from './components/DomainModal';
import Recommendations from './components/Recommendations';
import { defaultDomains } from './utils/defaultDomains';
import { saveToLocalStorage, loadFromLocalStorage, clearLocalStorage } from './utils/storage';
import './App.css';

function App() {
  const [domains, setDomains] = useState([]);
  const [nextId, setNextId] = useState(6);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDomain, setEditingDomain] = useState(null);
  const [showExamples, setShowExamples] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (saved && saved.domains && saved.domains.length > 0) {
      setDomains(saved.domains);
      setNextId(saved.nextId || 6);
      setShowExamples(false);
    } else {
      setShowExamples(true);
    }
  }, []);

  // Save to localStorage whenever domains change
  useEffect(() => {
    if (domains.length > 0) {
      saveToLocalStorage({ domains, nextId });
    }
  }, [domains, nextId]);

  const handleOpenModal = () => {
    setEditingDomain(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDomain(null);
  };

  const handleSaveDomain = (domainData) => {
    if (editingDomain) {
      // Update existing domain
      setDomains(domains.map(d => 
        d.id === editingDomain.id 
          ? { ...d, name: domainData.name, description: domainData.description }
          : d
      ));
    } else {
      // Add new domain
      const newDomain = {
        id: nextId,
        name: domainData.name,
        description: domainData.description,
        x: 4.5, // Center of grid
        y: 4.5,
      };
      setDomains([...domains, newDomain]);
      setNextId(nextId + 1);
    }
    handleCloseModal();
  };

  const handleUpdateDomain = (id, updates) => {
    setDomains(domains.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const handleDeleteDomain = (id) => {
    setDomains(domains.filter(d => d.id !== id));
  };

  const handleSelectDomain = (domain) => {
    setEditingDomain(domain);
    setIsModalOpen(true);
  };

  const handleLoadExamples = () => {
    setDomains(defaultDomains);
    setNextId(6);
    setShowExamples(false);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      clearLocalStorage();
      setDomains([]);
      setNextId(6);
      setShowExamples(true);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <nav className="nav-bar">
          <a href="/" className="logo">The PM Toolkit</a>
          <a href="/" className="back-link">← Back to Home</a>
        </nav>
        <div className="header-content">
          <div className="header-left">
            <h1>Build vs Buy Decision Framework</h1>
            <p className="tagline">
              Map your technical domains to strategic quadrants and make informed build/buy decisions
            </p>
          </div>
          <div className="header-actions">
            <button onClick={handleReset} className="btn-reset">
              Reset All Data
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {showExamples && (
          <div className="welcome-banner">
            <h2>👋 Welcome!</h2>
            <p>
              Start by loading example domains to see how the framework works, or add your own domains.
            </p>
            <button onClick={handleLoadExamples} className="btn-primary btn-large">
              Load Example Domains
            </button>
          </div>
        )}

        <div className="grid-section">
          <div className="grid-header">
            <h2>Domain Mapping</h2>
            <button onClick={handleOpenModal} className="btn-add">
              + Add Domain
            </button>
          </div>
          <BuildVsBuyGrid
            domains={domains}
            onUpdateDomain={handleUpdateDomain}
            onSelectDomain={handleSelectDomain}
          />
        </div>

        {domains.length > 0 && (
          <div className="recommendations-section">
            <Recommendations domains={domains} />
          </div>
        )}
      </main>

      <DomainModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveDomain}
        onDelete={handleDeleteDomain}
        editingDomain={editingDomain}
      />

      <footer className="app-footer">
        <p>
          Part of <strong>The PM Toolkit</strong> - A collection of practical product management tools
        </p>
        <p className="footer-links">
          <a href="../../index.html">← Back to Toolkit</a>
        </p>
      </footer>
    </div>
  );
}

export default App;

