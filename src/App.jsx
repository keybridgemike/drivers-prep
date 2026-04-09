import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import QuizPage from './pages/QuizPage';
import PracticeTestPage from './pages/PracticeTestPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/topic/:topicId" element={<TopicPage />} />
          <Route path="/quiz/:topicId" element={<QuizPage />} />
          <Route path="/practice-test" element={<PracticeTestPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
