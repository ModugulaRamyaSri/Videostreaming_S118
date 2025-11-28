import VideoCard from "./VideoCard";

interface ContentRowProps {
  title: string;
  videos: Array<{
    title: string;
    image: string;
    duration?: string;
    year?: string;
  }>;
  onVideoPlay: (video: { title: string; image: string }) => void;
}

const ContentRow = ({ title, videos, onVideoPlay }: ContentRowProps) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 px-4">{title}</h2>
      <div className="px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {videos.map((video, index) => (
            <VideoCard key={index} {...video} onPlay={() => onVideoPlay(video)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentRow;
