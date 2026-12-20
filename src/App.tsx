import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MCPServicePage } from './pages/MCPServicePage';
import { AIAgentPage } from './pages/AIAgentPage';
import type { PageRoute } from './data/catalog';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'mcp' || hash === 'mcp-service') return 'mcp';
  if (hash === 'agent' || hash === 'ai-agent' || hash === 'chat') return 'agent';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [pendingPrompt, setPendingPrompt] = useState<{
    id: number;
    text: string;
    autoSend: boolean;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAskAgent = useCallback(
    (prompt: string) => {
      setPendingPrompt({ id: Date.now(), text: prompt, autoSend: false });
      navigateTo('agent');
    },
    [navigateTo]
  );

  const handleTryTool = useCallback(
    (prompt: string) => {
      setPendingPrompt({ id: Date.now(), text: prompt, autoSend: true });
      navigateTo('agent');
    },
    [navigateTo]
  );

  const consumePrompt = useCallback(() => {
    setPendingPrompt(null);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#17231D]">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigateTo} onAskAgent={handleAskAgent} />
        )}
        {currentPage === 'mcp' && (
          <MCPServicePage onNavigate={navigateTo} onTryTool={handleTryTool} />
        )}
        {currentPage === 'agent' && (
          <AIAgentPage
            initialPrompt={pendingPrompt}
            onConsumeInitialPrompt={consumePrompt}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
