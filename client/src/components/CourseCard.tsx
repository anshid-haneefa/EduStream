import { Clock, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface CourseCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  progress?: number;
}

export default function CourseCard({
  id,
  title,
  thumbnail,
  duration,
  difficulty,
  progress,
}: CourseCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const difficultyColors = {
    Beginner: "bg-green-500/20 text-green-400",
    Intermediate: "bg-yellow-500/20 text-yellow-400",
    Advanced: "bg-red-500/20 text-red-400",
  };

  return (
    <div
      className="group relative cursor-pointer transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-course-${id}`}
    >
      <div
        className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
          isHovered ? "scale-105 shadow-2xl shadow-primary/20" : ""
        }`}
      >
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-sm md:text-base font-semibold mb-2 line-clamp-2" data-testid={`text-course-title-${id}`}>
            {title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span data-testid={`text-duration-${id}`}>{duration}</span>
            <BarChart3 className="w-3 h-3 ml-2" />
            <Badge variant="secondary" className={`text-xs ${difficultyColors[difficulty]}`} data-testid={`badge-difficulty-${id}`}>
              {difficulty}
            </Badge>
          </div>
        </div>

        {progress !== undefined && progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted/50">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
              data-testid={`progress-${id}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}
