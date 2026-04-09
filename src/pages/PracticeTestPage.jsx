import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { topics } from '../data/virginiaContent';
import './QuizPage.css';
import './PracticeTestPage.css';

function PracticeTestPage() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const TEST_SIZE = 25;

  useEffect(() => {
    // Pool all questions from all topics, shuffle, pick TEST_SIZE
    const allQuestions = topics.flatMap(topic =>
      topic.quiz.map(q => ({ ...q, topicTitle: topic.title, topicIcon: topic.icon }))
    );
    const shuffled = allQuestions.sort(() => Math.random() - 0.5).slice(0, TEST_SIZE);
    setQuestions(shuffled);
  }, []);

  if (questions.length === 0) {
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
      topicTitle: q.topicTitle,
      selected: optionIndex,
      correct: q.answer,
      wasCorrect: correct,
      options: q.options,
    }]);
  }

  function handleNext() {
    if (current < totalQ - 1) {
      setCurrent(current + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
      const pct = Math.round((score / totalQ) * 100);
      if (pct >= 80) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }
  }

  function restart() {
    const allQuestions = topics.flatMap(topic =>
      topic.quiz.map(q => ({ ...q, topicTitle: topic.title, topicIcon: topic.icon }))
    );
    const shuffled = allQuestions.sort(() => Math.random() - 0.5).slice(0, TEST_SIZE);
    setQuestions(shuffled);
    setCurrent(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  }

  if (finished) {
    const pct = Math.round((score / totalQ) * 100);
    const passed = pct >= 80;

    // Group wrong answers by topic
    const wrongByTopic = {};
    answers.filter(a => !a.wasCorrect).forEach(a => {
      if (!wrongByTopic[a.topicTitle]) wrongByTopic[a.topicTitle] = [];
      wrongByTopic[a.topicTitle].push(a);
    });

    return (
      <div className="quiz-page practice-test-page">
        {showConfetti && <Confetti recycle={false} numberOfPieces={400} />}
        <div className="quiz-results">
          <div className={`result-circle ${passed ? 'passed' : 'failed'}`}>
            <span className="result-pct">{pct}%</span>
          </div>

          <h1 className="result-title">
            {passed ? '🎉 You\'re Ready, Elise!' : '📚 Keep Studying!'}
          </h1>
          <p className="result-subtitle">
            {passed
              ? `${score}/${totalQ} correct — You'd pass the real test!`
              : `${score}/${totalQ} correct — The real test requires about 80%.`}
          </p>

          {Object.keys(wrongByTopic).length > 0 && (
            <div className="review-section">
              <h3 className="review-title">Topics to Review:</h3>
              {Object.entries(wrongByTopic).map(([topicTitle, items]) => (
                <div key={topicTitle} className="review-topic-group">
                  <h4 className="review-topic-name">{topicTitle}</h4>
                  {items.map((a, i) => (
                    <div key={i} className="review-card">
                      <p className="review-question">{a.question}</p>
                      <p className="review-wrong">Your answer: {a.options[a.selected]}</p>
                      <p className="review-correct">Correct: {a.options[a.correct]}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          <div className="result-actions">
            <button className="action-button primary" onClick={restart}
              style={{ background: 'linear-gradient(135deg, #818cf8, #c084fc)' }}>
              New Practice Test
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
    <div className="quiz-page practice-test-page">
      <div className="quiz-nav">
        <Link to="/" className="back-button">← Back to Path</Link>
      </div>

      <header className="quiz-header">
        <div className="practice-test-banner">
          <span>📝</span> Full Practice Test
          <span className="practice-topic-tag">{q.topicIcon} {q.topicTitle}</span>
        </div>
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${progressPct}%`, background: 'linear-gradient(90deg, #818cf8, #c084fc)' }} />
        </div>
        <div className="quiz-meta">
          <span className="quiz-counter">Question {current + 1} of {totalQ}</span>
          <span className="quiz-score-live">Score: {score}/{current}</span>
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
              <p className="feedback-correct">✅ Correct!</p>
            ) : (
              <p className="feedback-wrong">❌ Not quite — see the correct answer above.</p>
            )}
            <button className="next-button" onClick={handleNext}
              style={{ background: 'linear-gradient(135deg, #818cf8, #c084fc)' }}>
              {current < totalQ - 1 ? 'Next Question →' : 'See Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PracticeTestPage;
