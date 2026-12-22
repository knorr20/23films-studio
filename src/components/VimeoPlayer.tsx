interface VimeoPlayerProps {
  vimeoId: string;
  vimeoHash?: string;
  title: string;
}

export function VimeoPlayer({ vimeoId, vimeoHash, title }: VimeoPlayerProps) {
  const params = new URLSearchParams({
    title: "0",
    byline: "0",
    portrait: "0",
    dnt: "1",
  });
  if (vimeoHash) params.set("h", vimeoHash);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-bg-elevated">
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?${params.toString()}`}
        className="absolute inset-0 h-full w-full"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
        allowFullScreen
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
