import { CheckCircle2, Lock, Circle, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PathCourse {
  id: string;
  title: string;
  thumbnail: string;
  status: "completed" | "in-progress" | "locked";
  duration: string;
}

interface LearningPathProps {
  title: string;
  description: string;
  courses: PathCourse[];
  completedCount: number;
  totalCount: number;
}

export default function LearningPath({
  title,
  description,
  courses,
  completedCount,
  totalCount,
}: LearningPathProps) {
  const progressPercentage = (completedCount / totalCount) * 100;

  const getStatusIcon = (status: PathCourse['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case 'in-progress':
        return <Circle className="w-6 h-6 text-primary" />;
      case 'locked':
        return <Lock className="w-6 h-6 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: PathCourse['status']) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-500/10';
      case 'in-progress':
        return 'border-primary bg-primary/10';
      case 'locked':
        return 'border-muted bg-muted/5';
    }
  };

  return (
    <div className="px-4 md:px-8 lg:px-12 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-2" data-testid="text-path-title">
                {title}
              </h2>
              <p className="text-muted-foreground font-body" data-testid="text-path-description">
                {description}
              </p>
            </div>
            <Badge variant="secondary" className="bg-accent/50 text-accent-foreground px-4 py-2" data-testid="badge-progress">
              {completedCount} of {totalCount} completed
            </Badge>
          </div>

          {/* Progress Bar */}
          <div className="relative h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-purple-500 transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
              data-testid="progress-path"
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-12 left-8 md:left-12 bottom-12 w-0.5 bg-border" />

          <div className="space-y-6">
            {courses.map((course, index) => {
              const isLast = index === courses.length - 1;

              return (
                <div key={course.id} className="relative flex gap-6" data-testid={`path-course-${course.id}`}>
                  {/* Timeline Dot */}
                  <div className="relative flex-shrink-0 z-10">
                    <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${getStatusColor(course.status)} transition-all`}>
                      {getStatusIcon(course.status)}
                    </div>
                    {course.status === 'in-progress' && (
                      <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-75" />
                    )}
                  </div>

                  {/* Course Card */}
                  <Card className={`flex-1 p-4 hover-elevate transition-all ${
                    course.status === 'locked' ? 'opacity-60' : 'cursor-pointer'
                  }`}>
                    <div className="flex items-start gap-4">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-32 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1" data-testid={`text-course-title-${course.id}`}>
                          {course.title}
                        </h3>
                        <p className="text-sm text-muted-foreground" data-testid={`text-course-duration-${course.id}`}>
                          {course.duration}
                        </p>
                        <div className="mt-2">
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              course.status === 'completed'
                                ? 'border-green-500 text-green-500'
                                : course.status === 'in-progress'
                                ? 'border-primary text-primary'
                                : 'border-muted text-muted-foreground'
                            }`}
                            data-testid={`badge-status-${course.id}`}
                          >
                            {course.status === 'completed' && 'Completed'}
                            {course.status === 'in-progress' && 'In Progress'}
                            {course.status === 'locked' && 'Locked'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}

            {/* Achievement Badge */}
            {progressPercentage === 100 && (
              <div className="relative flex gap-6 pt-6">
                <div className="relative flex-shrink-0 z-10">
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-500 bg-yellow-500/10 flex items-center justify-center animate-pulse">
                    <Award className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>
                <Card className="flex-1 p-4 border-yellow-500/50 bg-yellow-500/5">
                  <h3 className="text-lg font-semibold text-yellow-500 mb-1">
                    Path Completed! 🎉
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Congratulations on completing this learning path
                  </p>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
