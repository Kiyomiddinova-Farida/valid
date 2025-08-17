import { memo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { store } from './lib/store/store';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import OfflineIndicator from './components/OfflineIndicator';
import Home from './pages/Home';
import Register from './pages/Register';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <Router>
            <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Header />
              <OfflineIndicator />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            </div>
          </Router>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default memo(App);