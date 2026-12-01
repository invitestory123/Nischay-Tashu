import { ExternalLink, Music, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { invitation } from "@/config/invitation";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  getPlayerState: () => number;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function MusicPlayer({ opened }: { opened: boolean }) {
  const { song } = invitation;
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const pendingPlayRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);

  const startPlayback = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) {
      pendingPlayRef.current = true;
      return;
    }
    try {
      player.unMute();
      player.playVideo();
    } catch {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !containerRef.current || !window.YT?.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: song.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: song.youtubeId,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            readyRef.current = true;
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              startPlayback();
            }
          },
          onStateChange: (event) => {
            if (cancelled || !window.YT) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setPlaying(true);
              setEmbedBlocked(false);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setPlaying(false);
            }
          },
          onError: () => {
            if (cancelled) return;
            setEmbedBlocked(true);
            setPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, [song.youtubeId, startPlayback]);

  useEffect(() => {
    if (opened && !embedBlocked) {
      startPlayback();
    }
  }, [opened, embedBlocked, startPlayback]);

  const togglePlay = () => {
    if (embedBlocked) {
      window.open(song.youtubeUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const player = playerRef.current;
    if (!player || !readyRef.current) {
      pendingPlayRef.current = true;
      return;
    }

    if (playing) {
      player.pauseVideo();
      setPlaying(false);
    } else {
      player.unMute();
      player.playVideo();
    }
  };

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed -bottom-10 -left-10 h-1 w-1 overflow-hidden opacity-0"
      >
        <div ref={containerRef} />
      </div>

      {opened && (
        <div className="fixed right-4 bottom-4 z-40 flex items-center gap-1.5 rounded-full border border-gold/60 bg-parchment/90 p-1.5 pr-3 shadow-[0_12px_30px_-14px_var(--color-ink)] backdrop-blur-md">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${song.title}` : `Play ${song.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-pine text-parchment transition-transform active:scale-95"
          >
            {playing ? (
              <Pause className="size-3.5" aria-hidden />
            ) : (
              <Play className="size-3.5 translate-x-0.5" aria-hidden />
            )}
          </button>

          <button type="button" onClick={togglePlay} className="flex items-center gap-2 text-left">
            <Music className={`size-3.5 text-gold ${playing ? "animate-pulse" : ""}`} aria-hidden />
            <span className="leading-tight">
              <span className="block text-[0.62rem] font-medium tracking-[0.12em] text-pine uppercase">
                {song.title}
              </span>
              <span className="block text-[0.55rem] text-ink/60">
                {embedBlocked ? "Listen on YouTube" : song.film}
              </span>
            </span>
          </button>

          <a
            href={song.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${song.title} on YouTube`}
            className="ml-1 text-ink/50 transition-colors hover:text-pine"
          >
            <ExternalLink className="size-3" aria-hidden />
          </a>
        </div>
      )}
    </>
  );
}
