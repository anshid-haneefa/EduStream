import { ChevronRight } from "lucide-react";
import CourseCard from "./CourseCard";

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

interface ContentRowProps {
  title: string;
  courses: Course[];
}

export default function ContentRow({ title, courses }: ContentRowProps) {
  return (
    <div className="space-y-4 px-4 md:px-8 lg:px-12" data-testid={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      {title && (
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-semibold font-display" data-testid="text-section-title">
            {title}
          </h2>
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 hover-elevate px-3 py-2 rounded-md" data-testid="button-view-all">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="relative">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
          {courses.map((course) => (
            <div key={course.id} className="flex-none w-64 md:w-80 snap-start">
              <CourseCard {...course} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
