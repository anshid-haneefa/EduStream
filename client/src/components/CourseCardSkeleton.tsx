export default function CourseCardSkeleton() {
  return (
    <div className="relative aspect-video rounded-lg overflow-hidden bg-card animate-pulse" data-testid="skeleton-course-card">
      <div className="w-full h-full bg-muted/30" />
      <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
        <div className="h-4 bg-muted/50 rounded w-3/4" />
        <div className="h-3 bg-muted/40 rounded w-1/2" />
      </div>
    </div>
  );
}
