import { useEffect, useRef, useState } from 'react';

const REELS = [1, 2, 3].map((n) => ({
  src: `${import.meta.env.BASE_URL}assets/pablo/reels/reel-${n}.mp4`,
  poster: `${import.meta.env.BASE_URL}assets/pablo/reels/reel-${n}.jpg`,
  likes: [128400, 96400, 211700][n - 1],
}));

const formatLikes = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : `${n}`);

export default function ReelsPlayer() {
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState(() => REELS.map(() => false));
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);
  const touchY = useRef(null);

  const go = (dir) => setIndex((i) => (i + dir + REELS.length) % REELS.length);

  // Play only while the footer is on screen; tell the BONO dock to stop
  // whenever a reel is actually playing so the two never overlap.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [index]);

  useEffect(() => {
    if (playing) window.dispatchEvent(new CustomEvent('pablo:reels-playing'));
  }, [playing, index]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        // Browser blocked sound-on playback: fall back to muted play.
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
      });
    } else video.pause();
  };

  const toggleLike = () =>
    setLiked((prev) => prev.map((v, i) => (i === index ? !v : v)));

  return (
    <div
      className="reels-player"
      onTouchStart={(e) => { touchY.current = e.touches[0].clientY; }}
      onTouchEnd={(e) => {
        if (touchY.current === null) return;
        const dy = e.changedTouches[0].clientY - touchY.current;
        if (Math.abs(dy) > 48) go(dy < 0 ? 1 : -1);
        touchY.current = null;
      }}
    >
      <video
        key={index}
        ref={videoRef}
        src={REELS[index].src}
        poster={REELS[index].poster}
        muted={muted}
        loop
        playsInline
        preload="auto"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Marwan Pablo edit reel"
      />
      {!playing && (
        <button type="button" className="reels-play-hint" onClick={togglePlay} aria-label="Play reel">▶</button>
      )}
      <span className="reels-count">{index + 1} / {REELS.length}</span>

      <div className="reels-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous reel">↑</button>
        <button type="button" onClick={() => go(1)} aria-label="Next reel">↓</button>
        <button
          type="button"
          className={liked[index] ? 'is-liked' : ''}
          onClick={toggleLike}
          aria-pressed={liked[index]}
          aria-label="Like this reel"
        >
          {liked[index] ? '♥' : '♡'}
          <small>{formatLikes(REELS[index].likes + (liked[index] ? 1 : 0))}</small>
        </button>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-pressed={!muted}
          aria-label={muted ? 'Unmute reel' : 'Mute reel'}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/>{muted ? <path d="m16 9 5 6M21 9l-5 6"/> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13"/>}</svg>
        </button>
      </div>
    </div>
  );
}
