import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ContentRow from "@/components/ContentRow";
import VideoPlayer from "@/components/VideoPlayer";
import movie1 from "@/assets/movie-1.jpg";
import movie2 from "@/assets/movie-2.jpg";
import movie3 from "@/assets/movie-3.jpg";
import movie4 from "@/assets/movie-4.jpg";
import movie5 from "@/assets/movie-5.jpg";
import movie6 from "@/assets/movie-6.jpg";

const Index = () => {
  const [currentVideo, setCurrentVideo] = useState<{ title: string; videoUrl: string } | null>(null);

  // Sample video URL - replace with actual video URLs from your backend
  const sampleVideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  const handleVideoPlay = (video: { title: string; image: string }) => {
    setCurrentVideo({ title: video.title, videoUrl: sampleVideoUrl });
  };

  const handleClosePlayer = () => {
    setCurrentVideo(null);
  };

  const trendingContent = [
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2024" },
    { title: "Enchanted Realms", image: movie2, duration: "1h 58m", year: "2024" },
    { title: "Stellar Voyage", image: movie3, duration: "2h 22m", year: "2024" },
    { title: "The Haunting", image: movie4, duration: "1h 45m", year: "2024" },
    { title: "Carnival Nights", image: movie5, duration: "1h 32m", year: "2024" },
    { title: "Deep Blue", image: movie6, duration: "1h 50m", year: "2024" },
  ];

  const actionMovies = [
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2024" },
    { title: "Stellar Voyage", image: movie3, duration: "2h 22m", year: "2024" },
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2023" },
    { title: "Stellar Voyage", image: movie3, duration: "2h 22m", year: "2023" },
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2022" },
    { title: "Stellar Voyage", image: movie3, duration: "2h 22m", year: "2022" },
  ];

  const sciFiMovies = [
    { title: "Stellar Voyage", image: movie3, duration: "2h 22m", year: "2024" },
    { title: "Enchanted Realms", image: movie2, duration: "1h 58m", year: "2024" },
    { title: "Deep Blue", image: movie6, duration: "1h 50m", year: "2024" },
    { title: "Stellar Voyage", image: movie3, duration: "2h 22m", year: "2023" },
    { title: "Enchanted Realms", image: movie2, duration: "1h 58m", year: "2023" },
    { title: "Deep Blue", image: movie6, duration: "1h 50m", year: "2023" },
  ];

  const horrorMovies = [
    { title: "The Haunting", image: movie4, duration: "1h 45m", year: "2024" },
    { title: "The Haunting", image: movie4, duration: "1h 45m", year: "2023" },
    { title: "The Haunting", image: movie4, duration: "1h 45m", year: "2022" },
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2024" },
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2023" },
    { title: "Urban Shadows", image: movie1, duration: "2h 5m", year: "2022" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Hero onPlay={() => handleVideoPlay({ title: "The Cosmic Frontier", image: movie3 })} />
        <div className="container mx-auto py-8 space-y-8">
          <ContentRow title="Trending Now" videos={trendingContent} onVideoPlay={handleVideoPlay} />
          <ContentRow title="Action & Adventure" videos={actionMovies} onVideoPlay={handleVideoPlay} />
          <ContentRow title="Sci-Fi Favorites" videos={sciFiMovies} onVideoPlay={handleVideoPlay} />
          <ContentRow title="Horror & Thriller" videos={horrorMovies} onVideoPlay={handleVideoPlay} />
        </div>
      </main>
      
      {currentVideo && (
        <VideoPlayer
          videoUrl={currentVideo.videoUrl}
          title={currentVideo.title}
          onClose={handleClosePlayer}
        />
      )}
    </div>
  );
};

export default Index;
