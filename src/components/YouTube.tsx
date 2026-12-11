type Props = {
  id: string;
  title?: string;
  /** height / width */
  ratio?: number;
  className?: string;
};

/** Direct YouTube embed */
export default function YouTube({ id, title, ratio = 480 / 854, className }: Props) {
  return (
    <div style={{ paddingTop: `${ratio * 100}%` }} className={className ? `${className} video-embed` : 'video-embed'}>
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title={title || 'YouTube video'}
        loading="lazy"
        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
