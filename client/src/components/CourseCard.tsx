import { Clock, BarChart3, Play, Plus, Info, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface CourseCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  progress?: number;
  instructor?: string;
  rating?: number;
}

export default function CourseCard({
  id,
  title,
  thumbnail,
  duration,
  difficulty,
  progress,
  instructor,
  rating,
}: CourseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isInList, setIsInList] = useState(false);

  const difficultyColors = {
    Beginner: "bg-green-500/20 text-green-400 border-green-500/30",
    Intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Advanced: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  const handleAddToList = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsInList(!isInList);
    console.log(`${isInList ? 'Removed from' : 'Added to'} My List:`, title);
  };

  const handleStartLearning = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Start Learning:', title);
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Preview:', title);
  };

  return (
    <div
      className="group relative cursor-pointer transition-all duration-300 ease-out"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onFocus={() => setIsExpanded(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsExpanded(false);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${title} course card`}
      data-testid={`card-course-${id}`}
    >
      <div
        className={`relative aspect-video rounded-lg overflow-visible transition-all duration-300 ${
          isExpanded ? "scale-110 z-10" : "scale-100"
        }`}
      >
        <div className="relative rounded-lg overflow-hidden shadow-2xl">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient overlay - always visible but enhanced on hover/focus */}
          <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
            isExpanded 
              ? "from-black via-black/60 to-black/40 opacity-100" 
              : "from-black/60 via-transparent to-transparent opacity-70"
          }`} />

          {/* Progress bar - positioned at bottom */}
          {progress !== undefined && progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted/30">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
                data-testid={`progress-${id}`}
              />
            </div>
          )}

          {/* Content overlay - visible on hover/focus */}
          <div className={`absolute inset-0 flex flex-col justify-between p-4 transition-all duration-300 ${
            isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}>
            {/* Top section - Quick actions */}
            <div className="flex items-start justify-between">
              <Badge 
                variant="secondary" 
                className={`text-xs border ${difficultyColors[difficulty]}`} 
                data-testid={`badge-difficulty-${id}`}
              >
                {difficulty}
              </Badge>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full bg-background/20 backdrop-blur hover:bg-background/40 border border-white/20"
                onClick={handleAddToList}
                aria-label={isInList ? 'Remove from my list' : 'Add to my list'}
                data-testid={`button-add-to-list-${id}`}
              >
                {isInList ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Bottom section - Course info and actions */}
            <div className="space-y-3">
              <div>
                <h3 className="text-base font-bold font-display mb-1 line-clamp-2" data-testid={`text-course-title-${id}`}>
                  {title}
                </h3>
                {instructor && (
                  <p className="text-xs text-muted-foreground" data-testid={`text-instructor-${id}`}>
                    {instructor}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs">
                {rating && (
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="font-semibold" data-testid={`text-rating-${id}`}>{rating}</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span data-testid={`text-duration-${id}`}>{duration}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  className="flex-1 gap-1.5 h-8"
                  onClick={handleStartLearning}
                  aria-label={progress ? 'Continue learning' : 'Start learning'}
                  data-testid={`button-start-learning-${id}`}
                >
                  <Play className="w-3.5 h-3.5" />
                  {progress ? 'Continue' : 'Start'}
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8 bg-background/20 backdrop-blur border-white/20"
                  onClick={handlePreview}
                  aria-label="Preview course"
                  data-testid={`button-preview-${id}`}
                >
                  <Info className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
