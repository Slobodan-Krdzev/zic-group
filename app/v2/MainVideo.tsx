"use client";
import Image from "next/image";
import { useCallback, useState } from "react";
import { MAIN_VIDEO } from "../Components/VideoLanding/data";
import { announcePlay, useStopWhenOtherPlays, youtubeId } from "./playback";

const PlayIcon = () => (
  <span className="v2-play" aria-hidden>
    <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
  </span>
);

// Главното видео во хирото. Додека MAIN_VIDEO е null, се гледа рамка „Видеото доаѓа наскоро“.
const MainVideo = () => {
  const [playing, setPlaying] = useState(false);
  const stop = useCallback(() => setPlaying(false), []);
  useStopWhenOtherPlays("main", stop);

  if (!MAIN_VIDEO) {
    return (
      <div className="v2-main-video v2-main-empty">
        <PlayIcon />
        <p>Видеото доаѓа наскоро</p>
      </div>
    );
  }

  const v = MAIN_VIDEO;
  const poster = v.poster ?? ("youtube" in v ? `https://i.ytimg.com/vi/${youtubeId(v.youtube)}/maxresdefault.jpg` : null);

  return (
    <div className="v2-main-video">
      {!playing ? (
        <button
          type="button"
          aria-label={`Пушти видео: ${v.title}`}
          onClick={() => {
            announcePlay("main");
            setPlaying(true);
          }}
        >
          {poster && <Image src={poster} alt="" fill priority sizes="(min-width: 940px) 900px, 94vw" />}
          <PlayIcon />
        </button>
      ) : "youtube" in v ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId(v.youtube)}?autoplay=1&playsinline=1&rel=0`}
          title={v.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <video src={v.src} poster={v.poster ?? undefined} controls autoPlay playsInline />
      )}
    </div>
  );
};

export default MainVideo;
