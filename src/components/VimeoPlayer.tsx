interface VimeoPlayerProps {
  vimeoId: string;
  vimeoHash?: string;
  title: string;
  autoPlay?: boolean;
}

export function VimeoPlayer({
  vimeoId,
  vimeoHash,
  title,
  autoPlay = false,
}: VimeoPlayerProps) {
  const params = new URLSearchParams({
    title: "0",
    byline: "0",
    portrait: "0",
    dnt: "1",
  });
  if (vimeoHash) params.set("h", vimeoHash);
  if (autoPlay) params.set("autoplay", "1");

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-bg-elevated">
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?${params.toString()}`}
        className="absolute inset-0 h-full w-full"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
        allowFullScreen
        title={title}
        loading={autoPlay ? "eager" : "lazy"}
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
