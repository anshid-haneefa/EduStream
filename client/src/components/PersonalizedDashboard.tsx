import ContentRow from "./ContentRow";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Sparkles, Clock } from "lucide-react";

interface Course {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  progress?: number;
  instructor?: string;
  rating?: number;
}

interface PersonalizedDashboardProps {
  continueWatching: Course[];
  recommended: Course[];
  trending: Course[];
  newCourses: Course[];
  completedCourse?: string;
}

export default function PersonalizedDashboard({
  continueWatching,
  recommended,
  trending,
  newCourses,
  completedCourse,
}: PersonalizedDashboardProps) {
  return (
    <div className="space-y-12 py-8">
      {/* Continue Learning - Top Priority */}
      {continueWatching.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4 px-4 md:px-8 lg:px-12">
            <Clock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold font-display" data-testid="text-section-continue">
              Continue Learning
            </h2>
          </div>
          <ContentRow title="" courses={continueWatching} />
        </div>
      )}

      {/* Recommended For You */}
      <div>
        <div className="flex items-center gap-3 mb-2 px-4 md:px-8 lg:px-12">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl md:text-3xl font-bold font-display" data-testid="text-section-recommended">
            Recommended For You
          </h2>
        </div>
        {completedCourse && (
          <div className="mb-4 px-4 md:px-8 lg:px-12">
            <Badge variant="secondary" className="bg-accent/50 text-accent-foreground" data-testid="badge-recommendation-reason">
              Because you completed "{completedCourse}"
            </Badge>
          </div>
        )}
        <ContentRow title="" courses={recommended} />
      </div>

      {/* Trending in Your Network */}
      <div>
        <div className="flex items-center gap-3 mb-2 px-4 md:px-8 lg:px-12">
          <TrendingUp className="w-6 h-6 text-green-500" />
          <h2 className="text-2xl md:text-3xl font-bold font-display" data-testid="text-section-trending">
            Trending in Your Network
          </h2>
        </div>
        <div className="mb-4 px-4 md:px-8 lg:px-12">
          <p className="text-sm text-muted-foreground">
            Popular courses among your connections
          </p>
        </div>
        <ContentRow title="" courses={trending} />
      </div>

      {/* New This Week */}
      <div>
        <div className="mb-4 px-4 md:px-8 lg:px-12">
          <h2 className="text-2xl md:text-3xl font-bold font-display" data-testid="text-section-new">
            New This Week
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Fresh content added recently
          </p>
        </div>
        <ContentRow title="" courses={newCourses} />
      </div>
    </div>
  );
}
