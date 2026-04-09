import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { getTopicById } from '../data/virginiaContent';
import { saveQuizScore } from '../data/progress';
import './QuizPage.css';

function QuizPage() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const topic = getTopicById(topicId);

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (topic) {
      // Shuffle questions
      const shuffled = [...topic.quiz]
        .map((q, i) => ({ ...q, originalIndex: i }))
        .sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
    }
  }, [topicId]);

  if (!topic || questions.length === 0) {
    return <div className="quiz-page"><p>Loading...</p></div>;
  }

  const q = questions[current];
  const totalQ = questions.length;

  function handleSelect(optionIndex) {
    if (showResult) return;
    setSelected(optionIndex);
    setShowResult(true);

    const correct = optionIndex === q.answer;
    if (correct) setScore(s => s + 1);

    setAnswers(prev => [...prev, {
      question: q.question,
      selected: optionIndex,
      correct: q.answer,
      wasCorrect: correct,
    }]);
  }

  function handleNext() {
    if (current < totalQ - 1) {
      setCurrent(current + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      const finalScore = score;
      const pct = saveQuizScore(topicId, finalScore, totalQ);
      setFinished(true);
      if (pct >= 80) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }
  }

  if (finished) {
    const pct = Math.round((score / totalQ) * 100);
    const passed = pct >= 80;

    return (
      <div className="quiz-page">
        {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}
        <div className="quiz-results" style={{ '--topic-color': topic.color }}>
          <div className={`result-circle ${passed ? 'passed' : 'failed'}`}>
            <span className="result-pct">{pct}%</span>
          </div>

          <h1 className="result-title">
            {passed ? '🎉 Amazing, Elise!' : '💪 Keep Going!'}
          </h1>
          <p className="result-subtitle">
            {passed
              ? `You scored ${score}/${totalQ} — this topic is mastered!`
              : `You scored ${score}/${totalQ} — you need 80% to master this topic.`}
          </p>

          {/* Review wrong answers */}
          {answers.filter(a => !a.wasCorrect).length > 0 && (
            <div className="review-section">
              <h3 className="review-title">Review These:</h3>
              {answers.filter(a => !a.wasCorrect).map((a, i) => (
                <div key={i} className="review-card">
                  <p className="review-question">{a.question}</p>
                  <p className="review-wrong">Your answer: {questions.find(q => q.question === a.question)?.options[a.selected]}</p>
                  <p className="review-correct">Correct: {questions.find(q => q.question === a.question)?.options[a.correct]}</p>
                </div>
              ))}
            </div>
          )}

          <div className="result-actions">
            <button className="action-button primary" onClick={() => {
              setCurrent(0);
              setSelected(null);
              setShowResult(false);
              setScore(0);
              setFinished(false);
              setAnswers([]);
              setQuestions(prev => [...prev].sort(() => Math.random() - 0.5));
            }} style={{ background: topic.color }}>
              Try Again
            </button>
            <button className="action-button secondary" onClick={() => navigate(`/topic/${topicId}`)}>
              Review Lessons
            </button>
            <Link to="/" className="action-button secondary">
              ← Back to Path
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = ((current) / totalQ) * 100;

  return (
    <div className="quiz-page">
      <div className="quiz-nav">
        <Link to={`/topic/${topicId}`} className="back-button">← Back to {topic.title}</Link>
      </div>

      <header className="quiz-header" style={{ '--topic-color': topic.color }}>
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${progressPct}%`, background: topic.color }} />
        </div>
        <div className="quiz-meta">
          <span className="quiz-topic-name">{topic.icon} {topic.title}</span>
          <span className="quiz-counter">Question {current + 1} of {totalQ}</span>
        </div>
      </header>

      <div className="quiz-question-area" key={current}>
        <h2 className="quiz-question">{q.question}</h2>

        <div className="quiz-options">
          {q.options.map((option, i) => {
            let className = 'quiz-option';
            if (showResult) {
              if (i === q.answer) className += ' correct';
              else if (i === selected && i !== q.answer) className += ' wrong';
              else className += ' dimmed';
            } else if (i === selected) {
              className += ' selected';
            }

            return (
              <button
                key={i}
                className={className}
                onClick={() => handleSelect(i)}
                disabled={showResult}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{option}</span>
                {showResult && i === q.answer && <span className="option-check">✓</span>}
                {showResult && i === selected && i !== q.answer && <span className="option-x">✗</span>}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="quiz-feedback" style={{ animation: 'fadeInUp 0.3s ease-out' }}>
            {selected === q.answer ? (
              <p className="feedback-correct">✅ Correct! Nice work!</p>
            ) : (
              <p className="feedback-wrong">❌ Not quite — the answer is highlighted in green above.</p>
            )}
            <button className="next-button" onClick={handleNext} style={{ background: topic.color }}>
              {current < totalQ - 1 ? 'Next Question →' : 'See Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizPage;
