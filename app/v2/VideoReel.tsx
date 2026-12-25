"use client";
import Image from "next/image";
import { useCallback, useState } from "react";
import { VIDEOS } from "../Components/VideoLanding/data";
import { announcePlay, useStopWhenOtherPlays, youtubeId } from "./playback";

// Најмногу 5 видеа во лак. Плеерот се вчитува дури по клик, и свири само едно видео.
const VideoReel = () => {
  const [playing, setPlaying] = useState<number | null>(null);
  const stop = useCallback(() => setPlaying(null), []);
  useStopWhenOtherPlays("reel", stop);
  const videos = VIDEOS.slice(0, 5);
  const middle = (videos.length - 1) / 2;

  return (
    <div className="v2-reel" role="group" aria-label="Наши видеа">
      {videos.map((v, i) => {
        const offset = i - middle;
        const style = {
          "--tilt": `${offset * 3}deg`,
          "--drop": `${offset * offset * 14}px`,
        } as React.CSSProperties;
        const poster =
          v.poster ?? ("youtube" in v ? `https://i.ytimg.com/vi/${youtubeId(v.youtube)}/oar2.jpg` : null);

        return (
          <figure key={"youtube" in v ? v.youtube : v.src} className="v2-clip" data-playing={playing === i} style={style}>
            <div className="v2-clip-frame">
              {playing === i ? (
                "youtube" in v ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId(v.youtube)}?autoplay=1&playsinline=1&rel=0`}
                    title={v.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video src={v.src} controls autoPlay playsInline />
                )
              ) : (
                <button type="button" onClick={() => { announcePlay("reel"); setPlaying(i); }} aria-label={`Пушти видео ${i + 1}: ${v.title}`}>
                  {poster && (
                    <Image src={poster} alt="" fill sizes="(min-width: 900px) 230px, 60vw" />
                  )}
                  <span className="v2-play" aria-hidden>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
                  </span>
                </button>
              )}
            </div>
            <figcaption>{v.title}</figcaption>
          </figure>
        );
      })}
    </div>
  );
};

export default VideoReel;
