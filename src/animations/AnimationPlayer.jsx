import { useState, useEffect, useCallback, useRef } from 'react';
import './AnimationPlayer.css';

/**
 * AnimationPlayer — plays through a sequence of "frames" like a mini-video.
 * Each frame has: { duration, render(progress), caption }
 *
 * Props:
 *   frames: array of { duration (ms), render: (progress 0-1) => JSX, caption: string }
 *   title: string
 *   width / height: SVG viewBox dimensions
 *   autoPlay: start automatically
 */
export default function AnimationPlayer({ frames, title, width = 800, height = 450, autoPlay = false }) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [hasStarted, setHasStarted] = useState(autoPlay);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const frameRef = useRef(0);

  const frame = frames[currentFrame];

  const advanceFrame = useCallback(() => {
    if (frameRef.current < frames.length - 1) {
      frameRef.current += 1;
      setCurrentFrame(frameRef.current);
      setProgress(0);
      startTimeRef.current = null;
    } else {
      // Finished
      setPlaying(false);
      setProgress(1);
    }
  }, [frames.length]);

  useEffect(() => {
    frameRef.current = currentFrame;
  }, [currentFrame]);

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const duration = frames[frameRef.current].duration;
      const p = Math.min(elapsed / duration, 1);
      setProgress(p);

      if (p >= 1) {
        advanceFrame();
        if (frameRef.current < frames.length) {
          startTimeRef.current = null;
          rafRef.current = requestAnimationFrame(animate);
        }
      } else {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, advanceFrame, frames]);

  function handlePlay() {
    if (currentFrame >= frames.length - 1 && progress >= 1) {
      // Restart
      setCurrentFrame(0);
      frameRef.current = 0;
      setProgress(0);
      startTimeRef.current = null;
    }
    setPlaying(true);
    setHasStarted(true);
  }

  function handlePause() {
    setPlaying(false);
    startTimeRef.current = null;
  }

  function handleSkipTo(idx) {
    setCurrentFrame(idx);
    frameRef.current = idx;
    setProgress(0);
    startTimeRef.current = null;
    if (!playing) {
      setPlaying(true);
      setHasStarted(true);
    }
  }

  const totalDuration = frames.reduce((s, f) => s + f.duration, 0);
  const elapsed = frames.slice(0, currentFrame).reduce((s, f) => s + f.duration, 0) + progress * frame.duration;
  const overallProgress = elapsed / totalDuration;

  return (
    <div className="anim-player">
      {title && <div className="anim-title">{title}</div>}

      <div className="anim-stage">
        {!hasStarted && (
          <div className="anim-overlay" onClick={handlePlay}>
            <div className="anim-play-big">▶</div>
            <div className="anim-play-text">Click to play</div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="anim-svg"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Dark background */}
          <rect x="0" y="0" width={width} height={height} fill="#0a0a14" rx="4" />

          {/* Frame content */}
          {frame.render(progress, currentFrame)}
        </svg>

        {/* Caption overlay */}
        {frame.caption && (
          <div className="anim-caption" key={currentFrame}>
            {frame.caption}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="anim-controls">
        <button className="anim-btn" onClick={playing ? handlePause : handlePlay}>
          {playing ? '⏸' : (currentFrame >= frames.length - 1 && progress >= 1) ? '↻' : '▶'}
        </button>

        {/* Progress bar */}
        <div className="anim-progress-bar" onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = (e.clientX - rect.left) / rect.width;
          const targetTime = pct * totalDuration;
          let acc = 0;
          for (let i = 0; i < frames.length; i++) {
            if (acc + frames[i].duration >= targetTime) {
              handleSkipTo(i);
              break;
            }
            acc += frames[i].duration;
          }
        }}>
          <div className="anim-progress-fill" style={{ width: `${overallProgress * 100}%` }} />
          {/* Frame markers */}
          {frames.map((f, i) => {
            const pos = frames.slice(0, i).reduce((s, ff) => s + ff.duration, 0) / totalDuration;
            return i > 0 ? (
              <div key={i} className="anim-frame-marker" style={{ left: `${pos * 100}%` }} />
            ) : null;
          })}
        </div>

        <span className="anim-counter">{currentFrame + 1}/{frames.length}</span>

        {/* Skip buttons */}
        <button className="anim-btn" disabled={currentFrame === 0}
          onClick={() => handleSkipTo(Math.max(0, currentFrame - 1))}>⏮</button>
        <button className="anim-btn" disabled={currentFrame >= frames.length - 1}
          onClick={() => handleSkipTo(Math.min(frames.length - 1, currentFrame + 1))}>⏭</button>
      </div>
    </div>
  );
}
