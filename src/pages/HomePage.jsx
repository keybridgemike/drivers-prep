import { Link } from 'react-router-dom';
import { topics } from '../data/virginiaContent';
import { getAllProgress, getOverallStats } from '../data/progress';
import './HomePage.css';

function HomePage() {
  const progress = getAllProgress();
  const stats = getOverallStats(topics);

  const completionPct = Math.round((stats.completedTopics / stats.totalTopics) * 100);

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="header-glow" />
        <h1 className="home-title">
          <span className="title-emoji">🚗</span>
          Virginia Driver's Prep
        </h1>
        <p className="home-subtitle">Hey Elise! Let's get you ready for that permit test</p>

        <div className="stats-bar">
          <div className="stat">
            <span className="stat-number">{stats.completedTopics}</span>
            <span className="stat-label">of {stats.totalTopics} topics mastered</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.totalQuizzesTaken}</span>
            <span className="stat-label">quizzes taken</span>
          </div>
          <div className="progress-ring-container">
            <svg className="progress-ring" viewBox="0 0 80 80">
              <circle className="progress-ring-bg" cx="40" cy="40" r="34" />
              <circle
                className="progress-ring-fill"
                cx="40" cy="40" r="34"
                strokeDasharray={`${completionPct * 2.136} ${213.6 - completionPct * 2.136}`}
                strokeDashoffset="53.4"
              />
            </svg>
            <span className="progress-ring-text">{completionPct}%</span>
          </div>
        </div>
      </header>

      <section className="topics-section">
        <h2 className="section-title">Your Learning Path</h2>
        <div className="pathway">
          <div className="pathway-line" />
          {topics.map((topic, index) => {
            const tp = progress[topic.id];
            const isCompleted = tp?.completed;
            const hasStarted = tp && (tp.lessonsRead?.length > 0 || tp.quizScores?.length > 0);
            const isNext = !hasStarted && (index === 0 || progress[topics[index - 1]?.id]?.completed);

            return (
              <Link
                to={`/topic/${topic.id}`}
                key={topic.id}
                className={`topic-node ${isCompleted ? 'completed' : ''} ${isNext ? 'next' : ''} ${hasStarted && !isCompleted ? 'in-progress' : ''}`}
                style={{ '--topic-color': topic.color, animationDelay: `${index * 0.08}s` }}
              >
                <div className="node-marker">
                  {isCompleted ? (
                    <span className="check-mark">✓</span>
                  ) : (
                    <span className="node-number">{index + 1}</span>
                  )}
                </div>
                <div className="node-content">
                  <div className="node-icon">{topic.icon}</div>
                  <div className="node-text">
                    <h3>{topic.title}</h3>
                    <p>{topic.description}</p>
                    {tp?.bestScore > 0 && (
                      <div className="node-score">Best: {tp.bestScore}%</div>
                    )}
                  </div>
                  {isNext && <span className="next-badge">START HERE</span>}
                  {hasStarted && !isCompleted && <span className="progress-badge">IN PROGRESS</span>}
                </div>
                <div className="node-arrow">→</div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="practice-section">
        <Link to="/practice-test" className="practice-test-button">
          <span className="practice-icon">📝</span>
          <div>
            <h3>Full Practice Test</h3>
            <p>Random questions from all topics — just like the real thing!</p>
          </div>
          <span className="practice-arrow">→</span>
        </Link>
      </section>

      <footer className="home-footer">
        <p>Based on the Virginia DMV Driver's Manual</p>
        <p className="footer-tip">Score 80% or higher on a topic quiz to mark it as mastered!</p>
      </footer>
    </div>
  );
}

export default HomePage;
