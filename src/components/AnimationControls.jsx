function AnimationControls({ isPlaying, onToggle }) {
  return (
    <div className="controls">
      <button
        className={`control-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
        onKeyDown={(e) => e.key === 'Enter' || e.key === ' ' ? onToggle() : null}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '댄스 시작!'}</span>
      </button>
      <p className="status-text">
        {isPlaying ? '🎵 고양이가 신나게 춤추고 있어요!' : '😴 고양이가 쉬고 있어요...'}
      </p>
    </div>
  );
}

export default AnimationControls;
