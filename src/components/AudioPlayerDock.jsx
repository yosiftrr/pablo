import { useEffect, useRef, useState } from 'react';

export default function AudioPlayerDock() {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef(null);

  useEffect(() => {
    // Sync state if user interacts
    return () => {};
  }, []);

  const sendCommand = (func, args = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube.com'
    );
  };

  const toggleAudio = () => {
    if (isPlaying) {
      sendCommand('mute');
      sendCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      sendCommand('unMute');
      sendCommand('playVideo');
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/* Hidden YouTube audio player for BONO (HYJoodnyCFc) */}
      <iframe
        ref={iframeRef}
        src="https://www.youtube.com/embed/HYJoodnyCFc?enablejsapi=1&autoplay=0&loop=1&playlist=HYJoodnyCFc&controls=0"
        title="Marwan Pablo - BONO Audio"
        allow="autoplay; encrypted-media"
        style={{
          position: 'fixed',
          width: '1px',
          height: '1px',
          opacity: 0,
          pointerEvents: 'none',
          bottom: 0,
          right: 0,
        }}
      />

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
