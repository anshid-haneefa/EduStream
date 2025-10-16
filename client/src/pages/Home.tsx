import Header from "@/components/Header";
import HeroBillboard from "@/components/HeroBillboard";
import CategoryNavBar from "@/components/CategoryNavBar";
import SearchInterface from "@/components/SearchInterface";
import PersonalizedDashboard from "@/components/PersonalizedDashboard";
import LearningPath from "@/components/LearningPath";
import MobileNavigation from "@/components/MobileNavigation";
import heroImage from "@assets/stock_images/student_learning_onl_1b0d7757.jpg";
import img1 from "@assets/stock_images/modern_office_worksp_5b8ef277.jpg";
import img2 from "@assets/stock_images/professional_busines_a06c76db.jpg";
import img3 from "@assets/stock_images/science_laboratory_r_e2d57639.jpg";
import img4 from "@assets/stock_images/graphic_design_works_1d906640.jpg";

export default function Home() {
  const continueWatching = [
    {
      id: "1",
      title: "React & TypeScript - Complete Guide",
      thumbnail: img1,
      duration: "12h 45m",
      difficulty: "Intermediate" as const,
      progress: 35,
      instructor: "Sarah Johnson",
      rating: 4.8,
    },
    {
      id: "2",
      title: "Advanced Node.js Development",
      thumbnail: img2,
      duration: "10h 20m",
      difficulty: "Advanced" as const,
      progress: 60,
      instructor: "Mike Chen",
      rating: 4.9,
    },
    {
      id: "3",
      title: "Data Structures & Algorithms",
      thumbnail: img3,
      duration: "15h 30m",
      difficulty: "Advanced" as const,
      progress: 20,
      instructor: "Dr. Lisa Wong",
      rating: 4.7,
    },
    {
      id: "4",
      title: "UI/UX Design Principles",
      thumbnail: img4,
      duration: "8h 15m",
      difficulty: "Beginner" as const,
      progress: 75,
      instructor: "Alex Rivera",
      rating: 4.6,
    },
  ];

  const recommendedCourses = [
    {
      id: "5",
      title: "Python for Data Science",
      thumbnail: img3,
      duration: "14h 30m",
      difficulty: "Intermediate" as const,
      instructor: "Dr. Emily Zhang",
      rating: 4.9,
    },
    {
      id: "6",
      title: "Digital Marketing Masterclass",
      thumbnail: img2,
      duration: "9h 45m",
      difficulty: "Beginner" as const,
      instructor: "James Wilson",
      rating: 4.7,
    },
    {
      id: "7",
      title: "Machine Learning A-Z",
      thumbnail: img1,
      duration: "20h 15m",
      difficulty: "Advanced" as const,
      instructor: "Dr. Robert Kim",
      rating: 4.8,
    },
    {
      id: "8",
      title: "Graphic Design Fundamentals",
      thumbnail: img4,
      duration: "7h 30m",
      difficulty: "Beginner" as const,
      instructor: "Sofia Martinez",
      rating: 4.6,
    },
  ];

  const trendingCourses = [
    {
      id: "9",
      title: "Web3 & Blockchain Basics",
      thumbnail: img1,
      duration: "11h 20m",
      difficulty: "Intermediate" as const,
      instructor: "Chris Anderson",
      rating: 4.7,
    },
    {
      id: "10",
      title: "Public Speaking Mastery",
      thumbnail: img2,
      duration: "5h 40m",
      difficulty: "Beginner" as const,
      instructor: "Maria Garcia",
      rating: 4.8,
    },
    {
      id: "11",
      title: "Quantum Computing Introduction",
      thumbnail: img3,
      duration: "13h 50m",
      difficulty: "Advanced" as const,
      instructor: "Dr. David Lee",
      rating: 4.5,
    },
    {
      id: "12",
      title: "3D Animation with Blender",
      thumbnail: img4,
      duration: "16h 25m",
      difficulty: "Intermediate" as const,
      instructor: "Anna Kowalski",
      rating: 4.9,
    },
  ];

  const newCourses = [
    {
      id: "13",
      title: "AI Prompt Engineering",
      thumbnail: img1,
      duration: "6h 15m",
      difficulty: "Beginner" as const,
      instructor: "Tom Harris",
      rating: 4.8,
    },
    {
      id: "14",
      title: "Sustainable Business Practices",
      thumbnail: img2,
      duration: "8h 30m",
      difficulty: "Intermediate" as const,
      instructor: "Rachel Green",
      rating: 4.7,
    },
    {
      id: "15",
      title: "Neuroscience Fundamentals",
      thumbnail: img3,
      duration: "12h 45m",
      difficulty: "Advanced" as const,
      instructor: "Dr. John Smith",
      rating: 4.9,
    },
    {
      id: "16",
      title: "Motion Graphics Design",
      thumbnail: img4,
      duration: "9h 20m",
      difficulty: "Intermediate" as const,
      instructor: "Laura Chen",
      rating: 4.6,
    },
  ];

  const learningPathCourses = [
    {
      id: "lp1",
      title: "JavaScript Fundamentals",
      thumbnail: img1,
      status: "completed" as const,
      duration: "8h 30m",
    },
    {
      id: "lp2",
      title: "React Essentials",
      thumbnail: img2,
      status: "in-progress" as const,
      duration: "12h 45m",
    },
    {
      id: "lp3",
      title: "Advanced React Patterns",
      thumbnail: img3,
      status: "locked" as const,
      duration: "10h 20m",
    },
    {
      id: "lp4",
      title: "Full-Stack Project",
      thumbnail: img4,
      status: "locked" as const,
      duration: "15h 15m",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />

      <HeroBillboard
        title="Master Full-Stack Web Development"
        description="Learn to build modern web applications from scratch. This comprehensive course covers React, Node.js, databases, and deployment - everything you need to become a professional developer."
        category="Programming"
        instructor="Sarah Johnson"
        rating={4.8}
        students={125000}
        backgroundImage={heroImage}
      />

      <CategoryNavBar />

      <div className="px-4 md:px-8 lg:px-12 py-8">
        <SearchInterface />
      </div>

      <PersonalizedDashboard
        continueWatching={continueWatching}
        recommended={recommendedCourses}
        trending={trendingCourses}
        newCourses={newCourses}
        completedCourse="Python Basics"
      />

      <LearningPath
        title="Full-Stack Developer Path"
        description="Master the complete web development stack from frontend to backend"
        courses={learningPathCourses}
        completedCount={1}
        totalCount={4}
      />

      <footer className="mt-20 border-t border-border py-12 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3
                className="font-semibold mb-4"
                data-testid="text-footer-heading-company"
              >
                Company
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-about"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-careers"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-press"
                  >
                    Press
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3
                className="font-semibold mb-4"
                data-testid="text-footer-heading-support"
              >
                Support
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-help"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-contact"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-faq"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3
                className="font-semibold mb-4"
                data-testid="text-footer-heading-legal"
              >
                Legal
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-terms"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-privacy"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3
                className="font-semibold mb-4"
                data-testid="text-footer-heading-social"
              >
                Follow Us
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-twitter"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-linkedin"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                    data-testid="link-youtube"
                  >
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div
            className="text-center text-sm text-muted-foreground"
            data-testid="text-copyright"
          >
            © 2025 EduStream. All rights reserved.
          </div>
        </div>
      </footer>

      <MobileNavigation />
    </div>
  );
}
