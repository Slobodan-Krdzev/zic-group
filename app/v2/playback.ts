import { useEffect } from "react";

export const youtubeId = (url: string) =>
  url.match(/(?:shorts\/|watch\?(?:.*&)?v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1] ?? url;

// Само едно видео свири во исто време на целата страница.
const PLAY_EVENT = "zic:v2-play";
export const announcePlay = (owner: string) => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: owner }));

export const useStopWhenOtherPlays = (owner: string, stop: () => void) => {
  useEffect(() => {
    const onPlay = (e: Event) => (e as CustomEvent<string>).detail !== owner && stop();
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [owner, stop]);
};
