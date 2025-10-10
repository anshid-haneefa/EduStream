import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroBillboardProps {
  title: string;
  description: string;
  category: string;
  instructor: string;
  rating: number;
  students: number;
  backgroundImage: string;
}

export default function HeroBillboard({
  title,
  description,
  category,
  instructor,
  rating,
  students,
  backgroundImage,
}: HeroBillboardProps) {
  return (
    <div className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative h-full flex items-center px-4 md:px-8 lg:px-12 pt-20">
        <div className="max-w-2xl space-y-4 md:space-y-6">
          <Badge className="bg-accent/80 backdrop-blur text-accent-foreground" data-testid="badge-category">
            {category}
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display leading-tight" data-testid="text-hero-title">
            {title}
          </h1>
          
          <div className="flex items-center gap-4 text-sm md:text-base">
            <span className="text-muted-foreground" data-testid="text-instructor">
              By {instructor}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="flex items-center gap-1" data-testid="text-rating">
              <span className="text-yellow-500">★</span>
              <span>{rating}</span>
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground" data-testid="text-students">
              {students.toLocaleString()} students
            </span>
          </div>

          <p className="text-base md:text-lg text-foreground/90 line-clamp-3 font-body" data-testid="text-description">
            {description}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <Button size="lg" className="gap-2" data-testid="button-start-learning">
              <Play className="w-5 h-5" />
              Start Learning
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-white/10 backdrop-blur border-white/20" data-testid="button-more-info">
              <Info className="w-5 h-5" />
              More Info
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
