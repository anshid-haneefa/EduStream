import PersonalizedDashboard from '../PersonalizedDashboard'
import img1 from '@assets/stock_images/modern_office_worksp_5b8ef277.jpg'
import img2 from '@assets/stock_images/professional_busines_a06c76db.jpg'
import img3 from '@assets/stock_images/science_laboratory_r_e2d57639.jpg'
import img4 from '@assets/stock_images/graphic_design_works_1d906640.jpg'

export default function PersonalizedDashboardExample() {
  const continueWatching = [
    {
      id: "1",
      title: "React & TypeScript",
      thumbnail: img1,
      duration: "12h 45m",
      difficulty: "Intermediate" as const,
      progress: 35,
      instructor: "Sarah Johnson",
      rating: 4.8,
    },
  ];

  const recommended = [
    {
      id: "2",
      title: "Advanced Node.js",
      thumbnail: img2,
      duration: "10h 20m",
      difficulty: "Advanced" as const,
      instructor: "Mike Chen",
      rating: 4.9,
    },
  ];

  const trending = [
    {
      id: "3",
      title: "Data Science Basics",
      thumbnail: img3,
      duration: "8h 30m",
      difficulty: "Beginner" as const,
      instructor: "Dr. Lisa Wong",
      rating: 4.7,
    },
  ];

  const newCourses = [
    {
      id: "4",
      title: "UI/UX Design 2025",
      thumbnail: img4,
      duration: "6h 15m",
      difficulty: "Intermediate" as const,
      instructor: "Alex Rivera",
      rating: 4.9,
    },
  ];

  return (
    <PersonalizedDashboard
      continueWatching={continueWatching}
      recommended={recommended}
      trending={trending}
      newCourses={newCourses}
      completedCourse="Python Basics"
    />
  )
}
