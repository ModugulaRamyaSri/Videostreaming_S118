import { Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-featured.jpg";

interface HeroProps {
  onPlay: () => void;
}

const Hero = ({ onPlay }: HeroProps) => {
  return (
    <section className="relative h-[80vh] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Featured content"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-6">
          <div className="inline-block px-4 py-1 bg-primary/20 border border-primary/50 rounded-full">
            <span className="text-sm font-semibold text-primary">Featured</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            The Cosmic Frontier
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
            Journey through the unknown reaches of space in this epic sci-fi adventure. 
            One astronaut's quest to save humanity from extinction.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 px-8" onClick={onPlay}>
              <Play className="h-5 w-5 fill-current" />
              Play Now
            </Button>
            <Button size="lg" variant="outline" className="gap-2 px-8 border-foreground/20 hover:border-primary hover:bg-secondary">
              <Plus className="h-5 w-5" />
              My List
            </Button>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <span className="px-2 py-1 border border-foreground/30 rounded">HD</span>
            <span className="text-muted-foreground">2024</span>
            <span className="text-muted-foreground">2h 18m</span>
            <span className="text-muted-foreground">Sci-Fi • Adventure</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
