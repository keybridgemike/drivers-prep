import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { getTopicById } from '../data/virginiaContent';
import { getTopicProgress, markLessonRead } from '../data/progress';
import { getVisualsForLesson } from '../components/TopicVisuals';
import './TopicPage.css';

function TopicPage() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const topic = getTopicById(topicId);
  const [currentLesson, setCurrentLesson] = useState(0);
  const progress = getTopicProgress(topicId);

  if (!topic) {
    return <div className="topic-page"><p>Topic not found.</p><Link to="/" className="back-button">← Back</Link></div>;
  }

  const lesson = topic.lessons[currentLesson];
  const allLessonsRead = topic.lessons.every((_, i) => progress.lessonsRead.includes(i));

  function handleMarkRead() {
    markLessonRead(topicId, currentLesson);
    if (currentLesson < topic.lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  }

  function renderContent(item, index) {
    switch (item.type) {
      case 'heading':
        return <h3 key={index} className="lesson-heading">{item.text}</h3>;
      case 'fact':
        return (
          <div key={index} className="fact-card" style={{ animationDelay: `${index * 0.05}s` }}>
            <div className="fact-bullet" style={{ background: topic.color }} />
            <p dangerouslySetInnerHTML={{ __html: formatBold(item.text) }} />
          </div>
        );
      case 'tip':
        return (
          <div key={index} className="tip-card" style={{ animationDelay: `${index * 0.05}s` }}>
            <span className="tip-icon">💡</span>
            <p dangerouslySetInnerHTML={{ __html: formatBold(item.text) }} />
          </div>
        );
      default:
        return null;
    }
  }

  function formatBold(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }

  return (
    <div className="topic-page">
      <div className="topic-nav">
        <Link to="/" className="back-button">← Back to Path</Link>
      </div>

      <header className="topic-header" style={{ '--topic-color': topic.color }}>
        <span className="topic-icon-large">{topic.icon}</span>
        <h1>{topic.title}</h1>
        <p className="topic-desc">{topic.description}</p>
        {progress.bestScore > 0 && (
          <div className="topic-best-score">
            Best Quiz Score: <strong>{progress.bestScore}%</strong>
            {progress.completed && <span className="mastered-badge">MASTERED ✓</span>}
          </div>
        )}
      </header>

      {/* Lesson tabs */}
      {topic.lessons.length > 1 && (
        <div className="lesson-tabs">
          {topic.lessons.map((l, i) => (
            <button
              key={i}
              className={`lesson-tab ${i === currentLesson ? 'active' : ''} ${progress.lessonsRead.includes(i) ? 'read' : ''}`}
              onClick={() => setCurrentLesson(i)}
              style={i === currentLesson ? { borderColor: topic.color } : {}}
            >
              {progress.lessonsRead.includes(i) && <span className="tab-check">✓</span>}
              {l.title}
            </button>
          ))}
        </div>
      )}

      {/* Visual components for this lesson */}
      {getVisualsForLesson(topicId, currentLesson).map(v => v)}

      {/* Lesson content */}
      <div className="lesson-content" key={currentLesson}>
        <h2 className="lesson-title">{lesson.title}</h2>
        <div className="lesson-items">
          {lesson.content.map((item, i) => renderContent(item, i))}
        </div>
      </div>

      {/* Actions */}
      <div className="topic-actions">
        {!progress.lessonsRead.includes(currentLesson) ? (
          <button className="action-button primary" onClick={handleMarkRead} style={{ background: topic.color }}>
            {currentLesson < topic.lessons.length - 1 ? 'Got It — Next Lesson →' : 'Got It! ✓'}
          </button>
        ) : currentLesson < topic.lessons.length - 1 ? (
          <button className="action-button secondary" onClick={() => setCurrentLesson(currentLesson + 1)}>
            Next Lesson →
          </button>
        ) : null}

        {allLessonsRead && (
          <button
            className="action-button quiz-button"
            onClick={() => navigate(`/quiz/${topicId}`)}
            style={{ background: `linear-gradient(135deg, ${topic.color}, #818cf8)` }}
          >
            📝 Take the Quiz!
          </button>
        )}

        {!allLessonsRead && progress.lessonsRead.includes(currentLesson) && currentLesson === topic.lessons.length - 1 && (
          <p className="read-all-hint">Read all lessons to unlock the quiz!</p>
        )}
      </div>
    </div>
  );
}

export default TopicPage;
