import { Play, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface VideoCardProps {
  title: string;
  image: string;
  duration?: string;
  year?: string;
  onPlay: () => void;
}

const VideoCard = ({ title, image, duration = "1h 45m", year = "2024", onPlay }: VideoCardProps) => {
  return (
    <Card className="group relative overflow-hidden border-border bg-card hover:ring-2 hover:ring-primary transition-all duration-300 cursor-pointer">
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <span>{year}</span>
          <span>•</span>
          <span>{duration}</span>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 gap-1" onClick={onPlay}>
            <Play className="h-3 w-3 fill-current" />
            Play
          </Button>
          <Button size="sm" variant="outline" className="border-foreground/20 hover:border-primary hover:bg-secondary">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default VideoCard;
