import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { Sidebar } from './components/layout/Sidebar';
import { TopNav } from './components/layout/TopNav';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { TransactionsList } from './components/transactions/TransactionsList';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    // Artificial delay to show initial smooth mount
    const timer = setTimeout(() => setIsReady(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      
      <div className="flex-1 flex flex-col min-w-0 relative">
        <TopNav />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth overflow-x-hidden">
          <AnimatePresence mode="wait">
            {!isReady ? (
               <motion.div 
                 key="loader"
                 initial={{ opacity: 0 }} 
                 animate={{ opacity: 1 }} 
                 exit={{ opacity: 0 }}
                 className="h-full flex items-center justify-center text-muted"
               >
                 Loading your workspace...
               </motion.div>
            ) : (
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="max-w-7xl mx-auto h-full"
              >
                {currentTab === 'dashboard' && <DashboardOverview />}
                {currentTab === 'transactions' && <div className="h-[800px] sm:h-[calc(100vh-140px)]"><TransactionsList /></div>}
                
                {(currentTab === 'analytics' || currentTab === 'settings') && (
                  <div className="h-full flex flex-col items-center justify-center h-[50vh] text-center">
                    <div className="p-4 bg-primary/10 rounded-full mb-4 text-primary">
                      {currentTab === 'analytics' ? 'Analytics' : 'Settings'}
                    </div>
                    <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
                    <p className="text-muted max-w-sm">This module is currently under development in the beta channel.</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <Toaster position="bottom-right" richColors theme="system" />
    </div>
  );
}

export default App;
