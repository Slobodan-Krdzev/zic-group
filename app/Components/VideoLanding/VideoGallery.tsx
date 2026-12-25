"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { VIDEOS, type ShowcaseVideo } from "./data";

// Колку видеа се гледаат одеднаш на компјутер (на телефон 2).
const PER_VIEW = 3;

// Само едно видео свири во исто време: кога едно почнува, другите застануваат.
const PLAY_EVENT = "zic:video-play";
const announcePlay = (key: string) => window.dispatchEvent(new CustomEvent<string>(PLAY_EVENT, { detail: key }));
const stopAll = () => announcePlay("");

const useStopWhenOtherPlays = (key: string, stop: () => void) => {
  useEffect(() => {
    const onPlay = (e: Event) => (e as CustomEvent<string>).detail !== key && stop();
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [key, stop]);
};

// Го вади ID-то од секаков YouTube линк (shorts, watch?v=, youtu.be) или прифаќа само ID.
const youtubeId = (url: string) =>
  url.match(/(?:shorts\/|watch\?v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1] ?? url;

const videoKey = (v: ShowcaseVideo) => ("youtube" in v ? v.youtube : v.src);

const PlayButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`Пушти: ${label}`}
    className="absolute inset-0 flex items-end justify-center pb-5 lg:pb-8 bg-gradient-to-t from-black/40 via-transparent to-transparent"
  >
    <span className="glassPlay">▶</span>
  </button>
);

const FileVideo = ({ video }: { video: Extract<ShowcaseVideo, { src: string }> }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stop = useRef(() => ref.current?.pause()).current;
  useStopWhenOtherPlays(video.src, stop);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      announcePlay(video.src);
      // play() може да биде одбиено од прелистувачот, тогаш покажи ги стандардните контроли.
      el.play().catch(() => setPlaying(true));
    } else {
      el.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster ?? undefined}
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onClick={toggle}
        controls={playing}
        className="absolute inset-0 w-full h-full object-cover cursor-pointer"
      />
      {!playing && <PlayButton label={video.title} onClick={toggle} />}
    </>
  );
};

// YouTube плеерот се вчитува дури кога ќе се кликне, за страницата да остане брза.
const YouTubeVideo = ({ video }: { video: Extract<ShowcaseVideo, { youtube: string }> }) => {
  const id = youtubeId(video.youtube);
  const [playing, setPlaying] = useState(false);
  const stop = useRef(() => setPlaying(false)).current;
  useStopWhenOtherPlays(video.youtube, stop);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    );
  }

  return (
    <>
      <Image
        src={video.poster ?? `https://i.ytimg.com/vi/${id}/oar2.jpg`}
        alt={video.title}
        fill
        sizes="(min-width: 768px) 280px, 45vw"
        className="object-cover"
      />
      <PlayButton
        label={video.title}
        onClick={() => {
          announcePlay(video.youtube);
          setPlaying(true);
        }}
      />
    </>
  );
};

const VideoCard = ({ video }: { video: ShowcaseVideo }) => (
  <figure className="glassCard group">
    <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-bgMain/60 ring-1 ring-textMain/40">
      {"youtube" in video ? <YouTubeVideo video={video} /> : <FileVideo video={video} />}
    </div>
  </figure>
);

const Placeholder = () => (
  <div className="glassCard">
    <div className="aspect-[9/16] rounded-xl ring-1 ring-white/10 bg-white/[0.03] flex flex-col items-center justify-center gap-4 text-white/70">
      <span className="glassPlay">▶</span>
      <span>Видео наскоро</span>
    </div>
  </div>
);

// Карусел: 3 видеа на екран (2 на телефон), секој клик на стрелка носи нови 3 (на телефон 2).
const VideoGallery = () => {
  // Полни редови од 3, и секогаш барем 2 реда, за стрелките секогаш да имаат што да покажат.
  // Празните места се пополнуваат со „Видео наскоро“ додека не се додадат вистински видеа.
  const total = Math.max(PER_VIEW * 2, Math.ceil(VIDEOS.length / PER_VIEW) * PER_VIEW);
  const fillers = total - VIDEOS.length;

  return (
    <div className="relative w-11/12 max-w-4xl m-auto">
      {/* Сини светла зад стаклото, без нив ефектот на стакло не се гледа */}
      <div aria-hidden className="pointer-events-none absolute -top-10 left-0 w-2/3 h-2/3 rounded-full bg-[#0074e4]/40 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 w-2/3 h-2/3 rounded-full bg-[#4BB3FF]/25 blur-[100px]" />

      <Swiper
        modules={[Navigation, Pagination, A11y]}
        slidesPerView={2}
        slidesPerGroup={2}
        spaceBetween={16}
        breakpoints={{ 768: { slidesPerView: PER_VIEW, slidesPerGroup: PER_VIEW, spaceBetween: 28 } }}
        navigation={{ prevEl: ".vg-prev", nextEl: ".vg-next" }}
        pagination={{ el: ".vg-dots", clickable: true }}
        onSlideChange={stopAll}
        a11y={{ prevSlideMessage: "Претходни видеа", nextSlideMessage: "Следни видеа" }}
        className="videoCarousel !px-8 !py-12"
      >
        {VIDEOS.map((v) => (
          <SwiperSlide key={videoKey(v)}>
            <VideoCard video={v} />
          </SwiperSlide>
        ))}
        {Array.from({ length: fillers }, (_, i) => (
          <SwiperSlide key={`placeholder-${i}`}>
            <Placeholder />
          </SwiperSlide>
        ))}
      </Swiper>

      {total > 2 && (
        <div className="relative flex items-center justify-center gap-6 -mt-2">
          <button type="button" className="vg-prev glassArrow" aria-label="Претходни видеа">
            ←
          </button>
          <div className="vg-dots !w-auto flex gap-2" />
          <button type="button" className="vg-next glassArrow" aria-label="Следни видеа">
            →
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoGallery;
