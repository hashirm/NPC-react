import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ChatBot from './components/chatBot';
import { useEffect } from 'react';

const App = () => {
  useEffect(()=> {
    const newSessionId =
      "session-" + Math.random().toString(36).substr(2, 9);
    localStorage.setItem("sessionId", newSessionId);
  }, [])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ChatBot />} />
      </Routes>
    </Router>
  );
};

export default App;
