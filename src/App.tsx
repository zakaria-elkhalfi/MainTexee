import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Login from './pages/Login';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <div className="min-h-screen">
      <Login />
    </div>
  );
}

export default App;