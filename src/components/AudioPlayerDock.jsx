import { useEffect, useRef, useState } from 'react';

const VIDEO_ID = 'HYJoodnyCFc';

export default function AudioPlayerDock() {
  const [isPlaying, setIsPlaying] = useState(false);
  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const warmedRef = useRef(false);
  const wantPlayRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !mountRef.current || playerRef.current) return;
      playerRef.current = new window.YT.Player(mountRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: (e) => {
            readyRef.current = true;
            // Pre-buffer silently: muted autoplay is allowed, so play muted
            // right away — the stream buffers while the visitor browses,
            // and the first click on the dock then starts almost instantly.
            e.target.mute();
            e.target.playVideo();
            if (wantPlayRef.current) {
              e.target.unMute();
              e.target.setVolume(80);
            }
          },
          onStateChange: (e) => {
            // Once the muted pre-roll is actually playing, rewind and park it:
            // the buffer is warm, so un-muting later starts within ~1s.
            if (e.data === window.YT.PlayerState.PLAYING && !warmedRef.current) {
              warmedRef.current = true;
              if (!wantPlayRef.current) {
                e.target.pauseVideo();
                e.target.seekTo(0, true);
              }
            }
            if (e.data === window.YT.PlayerState.ENDED) {
              e.target.playVideo();
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
      playerRef.current = null;
    };
  }, []);

  // Reels take over the sound: stop BONO as soon as a reel plays.
  useEffect(() => {
    const stopForReels = () => {
      wantPlayRef.current = false;
      const player = playerRef.current;
      if (player && readyRef.current) {
        player.mute();
        player.pauseVideo();
      }
      setIsPlaying(false);
    };
    window.addEventListener('pablo:reels-playing', stopForReels);
    return () => window.removeEventListener('pablo:reels-playing', stopForReels);
  }, []);

  const toggleAudio = () => {
    const player = playerRef.current;
    if (isPlaying) {
      wantPlayRef.current = false;
      if (player && readyRef.current) {
        player.mute();
        player.pauseVideo();
      }
      setIsPlaying(false);
    } else {
      wantPlayRef.current = true;
      if (player && readyRef.current) {
        player.unMute();
        player.setVolume(80);
        player.playVideo();
      }
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/* Hidden YouTube audio player for BONO — pre-buffered muted on load
          so toggling the dock starts playback within about a second */}
      <div
        style={{
          position: 'fixed',
          width: '1px',
          height: '1px',
          opacity: 0,
          pointerEvents: 'none',
          bottom: 0,
          right: 0,
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <div ref={mountRef} />
      </div>

      <aside className="audio-dock" aria-label="BONO Audio Control">
        <button
          type="button"
          className={`audio-dock-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={toggleAudio}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Mute BONO audio' : 'Play BONO audio'}
        >
          <span className="audio-eq" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="audio-dock-text">
            <strong>BONO</strong>
            <small>{isPlaying ? 'SOUND ON' : 'SOUND OFF'}</small>
          </span>
        </button>
      </aside>
    </>
  );
}
