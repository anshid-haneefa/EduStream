import LearningPath from '../LearningPath'
import img1 from '@assets/stock_images/modern_office_worksp_5b8ef277.jpg'
import img2 from '@assets/stock_images/professional_busines_a06c76db.jpg'
import img3 from '@assets/stock_images/science_laboratory_r_e2d57639.jpg'

export default function LearningPathExample() {
  const courses = [
    {
      id: "1",
      title: "JavaScript Fundamentals",
      thumbnail: img1,
      status: "completed" as const,
      duration: "8h 30m",
    },
    {
      id: "2",
      title: "React Essentials",
      thumbnail: img2,
      status: "in-progress" as const,
      duration: "12h 45m",
    },
    {
      id: "3",
      title: "Advanced React Patterns",
      thumbnail: img3,
      status: "locked" as const,
      duration: "10h 20m",
    },
  ];

  return (
    <LearningPath
      title="Full-Stack Developer Path"
      description="Master the complete web development stack from frontend to backend"
      courses={courses}
      completedCount={1}
      totalCount={3}
    />
  )
}
