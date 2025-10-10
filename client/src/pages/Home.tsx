import Header from "@/components/Header";
import HeroBillboard from "@/components/HeroBillboard";
import ContentRow from "@/components/ContentRow";
import CategoryGrid from "@/components/CategoryGrid";
import heroImage from '@assets/stock_images/student_learning_onl_1b0d7757.jpg';
import img1 from '@assets/stock_images/modern_office_worksp_5b8ef277.jpg';
import img2 from '@assets/stock_images/professional_busines_a06c76db.jpg';
import img3 from '@assets/stock_images/science_laboratory_r_e2d57639.jpg';
import img4 from '@assets/stock_images/graphic_design_works_1d906640.jpg';

export default function Home() {
  const continueWatching = [
    {
      id: "1",
      title: "React & TypeScript - Complete Guide",
      thumbnail: img1,
      duration: "12h 45m",
      difficulty: "Intermediate" as const,
      progress: 35,
    },
    {
      id: "2",
      title: "Advanced Node.js Development",
      thumbnail: img2,
      duration: "10h 20m",
      difficulty: "Advanced" as const,
      progress: 60,
    },
    {
      id: "3",
      title: "Data Structures & Algorithms",
      thumbnail: img3,
      duration: "15h 30m",
      difficulty: "Advanced" as const,
      progress: 20,
    },
    {
      id: "4",
      title: "UI/UX Design Principles",
      thumbnail: img4,
      duration: "8h 15m",
      difficulty: "Beginner" as const,
      progress: 75,
    },
  ];

  const popularCourses = [
    {
      id: "5",
      title: "Python for Data Science",
      thumbnail: img3,
      duration: "14h 30m",
      difficulty: "Intermediate" as const,
    },
    {
      id: "6",
      title: "Digital Marketing Masterclass",
      thumbnail: img2,
      duration: "9h 45m",
      difficulty: "Beginner" as const,
    },
    {
      id: "7",
      title: "Machine Learning A-Z",
      thumbnail: img1,
      duration: "20h 15m",
      difficulty: "Advanced" as const,
    },
    {
      id: "8",
      title: "Graphic Design Fundamentals",
      thumbnail: img4,
      duration: "7h 30m",
      difficulty: "Beginner" as const,
    },
  ];

  const trendingNow = [
    {
      id: "9",
      title: "Web3 & Blockchain Basics",
      thumbnail: img1,
      duration: "11h 20m",
      difficulty: "Intermediate" as const,
    },
    {
      id: "10",
      title: "Public Speaking Mastery",
      thumbnail: img2,
      duration: "5h 40m",
      difficulty: "Beginner" as const,
    },
    {
      id: "11",
      title: "Quantum Computing Introduction",
      thumbnail: img3,
      duration: "13h 50m",
      difficulty: "Advanced" as const,
    },
    {
      id: "12",
      title: "3D Animation with Blender",
      thumbnail: img4,
      duration: "16h 25m",
      difficulty: "Intermediate" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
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

      <div className="space-y-12 py-12">
        <ContentRow title="Continue Watching" courses={continueWatching} />
        <ContentRow title="Popular Courses" courses={popularCourses} />
        <CategoryGrid />
        <ContentRow title="Trending Now" courses={trendingNow} />
      </div>

      <footer className="mt-20 border-t border-border py-12 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4" data-testid="text-footer-heading-company">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-about">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-careers">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-press">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4" data-testid="text-footer-heading-support">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-help">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-contact">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4" data-testid="text-footer-heading-legal">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4" data-testid="text-footer-heading-social">Follow Us</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-twitter">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-linkedin">LinkedIn</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-youtube">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 EduStream. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
