"use client";

import { useRef, useState } from "react";
import Icon from "./Icon";

/** Promo video with a poster and one big play button. Browser controls appear after it starts. */
export default function PromoPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    ref.current?.play().catch(() => {});
  }

  return (
    <div className="player">
      <video
        ref={ref}
        src="/videos/shieldwave-promo-landscape.mp4"
        poster="/images/thumbnail-promo-landscape.jpg"
        controls={started}
        playsInline
        preload="none"
        onEnded={() => { setStarted(false); ref.current?.load(); }}
      />
      {!started && (
        <button type="button" className="player-btn" onClick={start} aria-label="Play the Shieldwave video">
          <span><Icon name="play" size={26} /></span>
        </button>
      )}
    </div>
  );
}
