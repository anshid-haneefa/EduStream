import { ArrowLeft, Play, Clock, BarChart3, Users, Star, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import VideoPlayer from "@/components/VideoPlayer";
import ContentRow from "@/components/ContentRow";
import { useLocation } from "wouter";
import thumbnail from '@assets/stock_images/student_learning_onl_1b0d7757.jpg';
import img1 from '@assets/stock_images/modern_office_worksp_5b8ef277.jpg';
import img2 from '@assets/stock_images/professional_busines_a06c76db.jpg';
import img3 from '@assets/stock_images/science_laboratory_r_e2d57639.jpg';

export default function CourseDetail() {
  const [, setLocation] = useLocation();

  const curriculum = [
    { id: 1, title: "Introduction to Web Development", duration: "15:30", completed: true },
    { id: 2, title: "Setting Up Your Development Environment", duration: "22:45", completed: true },
    { id: 3, title: "HTML Fundamentals", duration: "45:20", completed: true },
    { id: 4, title: "CSS Styling and Layouts", duration: "52:10", completed: false },
    { id: 5, title: "JavaScript Basics", duration: "1:15:30", completed: false },
    { id: 6, title: "React Introduction", duration: "1:05:45", completed: false },
  ];

  const reviews = [
    { id: 1, name: "John Doe", rating: 5, text: "Excellent course! Very comprehensive and well-structured.", avatar: "JD" },
    { id: 2, name: "Jane Smith", rating: 4, text: "Great content, learned a lot. Would recommend!", avatar: "JS" },
    { id: 3, name: "Mike Wilson", rating: 5, text: "The instructor explains everything clearly. Best course I've taken!", avatar: "MW" },
  ];

  const relatedCourses = [
    {
      id: "r1",
      title: "Advanced React Patterns",
      thumbnail: img1,
      duration: "10h 30m",
      difficulty: "Advanced" as const,
    },
    {
      id: "r2",
      title: "Node.js Backend Development",
      thumbnail: img2,
      duration: "12h 15m",
      difficulty: "Intermediate" as const,
    },
    {
      id: "r3",
      title: "Database Design Fundamentals",
      thumbnail: img3,
      duration: "8h 45m",
      difficulty: "Beginner" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-12">
        <div className="px-4 md:px-8 lg:px-12">
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => setLocation("/")}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Browse
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <VideoPlayer thumbnail={thumbnail} title="Master Full-Stack Web Development" />

              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <Badge className="mb-3 bg-accent/80 text-accent-foreground" data-testid="badge-category">
                      Programming
                    </Badge>
                    <h1 className="text-3xl md:text-4xl font-bold font-display mb-3" data-testid="text-course-title">
                      Master Full-Stack Web Development
                    </h1>
                    <p className="text-muted-foreground font-body" data-testid="text-course-description">
                      Learn to build modern web applications from scratch. This comprehensive course covers React, Node.js, databases, and deployment.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm mb-6">
                  <div className="flex items-center gap-2" data-testid="info-rating">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold">4.8</span>
                    <span className="text-muted-foreground">(12,450 ratings)</span>
                  </div>
                  <div className="flex items-center gap-2" data-testid="info-students">
                    <Users className="w-4 h-4" />
                    <span className="text-muted-foreground">125,000 students</span>
                  </div>
                  <div className="flex items-center gap-2" data-testid="info-duration">
                    <Clock className="w-4 h-4" />
                    <span className="text-muted-foreground">45 hours</span>
                  </div>
                  <div className="flex items-center gap-2" data-testid="info-difficulty">
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-muted-foreground">Intermediate</span>
                  </div>
                </div>

                <Tabs defaultValue="curriculum" className="w-full">
                  <TabsList className="w-full justify-start">
                    <TabsTrigger value="curriculum" data-testid="tab-curriculum">Curriculum</TabsTrigger>
                    <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                    <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
                  </TabsList>

                  <TabsContent value="curriculum" className="space-y-2 mt-6">
                    {curriculum.map((lesson) => (
                      <Card key={lesson.id} className="p-4 hover-elevate transition-all cursor-pointer" data-testid={`lesson-${lesson.id}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {lesson.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                            ) : (
                              <Play className="w-5 h-5 text-muted-foreground" />
                            )}
                            <span className={lesson.completed ? "line-through text-muted-foreground" : ""} data-testid={`lesson-title-${lesson.id}`}>
                              {lesson.title}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground" data-testid={`lesson-duration-${lesson.id}`}>
                            {lesson.duration}
                          </span>
                        </div>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="overview" className="mt-6">
                    <div className="space-y-6 font-body">
                      <div>
                        <h3 className="text-xl font-semibold mb-3">What you'll learn</h3>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                            <span>Build full-stack applications with React and Node.js</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                            <span>Master modern JavaScript and TypeScript</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                            <span>Work with databases and APIs</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                            <span>Deploy applications to production</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="reviews" className="space-y-4 mt-6">
                    {reviews.map((review) => (
                      <Card key={review.id} className="p-4" data-testid={`review-${review.id}`}>
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarFallback>{review.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold" data-testid={`review-name-${review.id}`}>{review.name}</span>
                              <div className="flex items-center gap-1">
                                {Array.from({ length: review.rating }).map((_, i) => (
                                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground" data-testid={`review-text-${review.id}`}>
                              {review.text}
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Your Instructor</h3>
                <div className="flex items-start gap-3 mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold" data-testid="text-instructor-name">Sarah Johnson</h4>
                    <p className="text-sm text-muted-foreground" data-testid="text-instructor-title">Senior Software Engineer</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground font-body" data-testid="text-instructor-bio">
                  With over 10 years of experience in web development, Sarah has worked with major tech companies and taught thousands of students worldwide.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Course Progress</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Overall Progress</span>
                      <span className="font-semibold" data-testid="text-progress-percentage">35%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[35%]" data-testid="progress-bar" />
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Completed:</span>
                      <span data-testid="text-completed-lessons">3 of 6 lessons</span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span>Time spent:</span>
                      <span data-testid="text-time-spent">2h 45m</span>
                    </div>
                  </div>
                </div>
              </Card>

              <Button className="w-full gap-2" size="lg" data-testid="button-continue-learning">
                <Play className="w-5 h-5" />
                Continue Learning
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <ContentRow title="Related Courses" courses={relatedCourses} />
        </div>
      </div>
    </div>
  );
}
