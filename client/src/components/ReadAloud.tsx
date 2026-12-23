import { useEffect, useState } from 'react';

function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function ReadAloud({ text }: { text: string }) {
  const [supported] = useState(speechSupported);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    return () => {
      if (speechSupported()) window.speechSynthesis.cancel();
    };
  }, [text]);

  if (!supported) return null;

  const play = () => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utter.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
    setPaused(false);
  };

  const pause = () => {
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Read aloud">
      <button type="button" className="btn btn-outline btn-sm" onClick={play}>
        ▶ Play
      </button>
      <button type="button" className="btn btn-outline btn-sm" onClick={pause} disabled={!speaking}>
        {paused ? '▶ Resume' : '❚❚ Pause'}
      </button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={stop} disabled={!speaking && !paused}>
        ■ Stop
      </button>
    </div>
  );
}

export function plainTextFromHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
