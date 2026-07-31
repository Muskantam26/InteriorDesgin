import React, { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { HelmetProvider } from 'react-helmet-async';
import { store, persistor } from './redux/store';
import { useLenis } from './hooks/useLenis';
import { AppRoutes } from './routes/AppRoutes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import { ScrollProgress } from './components/ScrollProgress';
import { Cursor } from './components/Cursor';
import { VideoModal } from './components/VideoModal';
import { ToastContainer } from './components/Toast';

// Component to scroll to top automatically on route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const MainContent = () => {
  useLenis();

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F8F8F8] custom-cursor-active font-sans antialiased selection:bg-[#D6B36A] selection:text-black">
      <ScrollToTop />
      <Loader />
      <ScrollProgress />
      <Cursor />
      <Navbar />
      
      <main className="min-h-[calc(100vh-300px)]">
        <AppRoutes />
      </main>

      <Footer />
      <VideoModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <HelmetProvider>
          <BrowserRouter>
            <MainContent />
          </BrowserRouter>
        </HelmetProvider>
      </PersistGate>
    </ReduxProvider>
  );
}

export default App;
