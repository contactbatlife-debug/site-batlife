// `vertical` : cadre 9:16 pour les vidéos au format Short. Sinon cadre 16:9.
export default function VideoEmbed({ videoId, title, vertical = false }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-black my-4 ${vertical
        ? "w-full max-w-[280px] mx-auto pb-[177.78%]"
        : "w-full pb-[56.25%]"}`}
    >
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        frameBorder="0"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}