import ContentRow from '../ContentRow'
import img1 from '@assets/stock_images/modern_office_worksp_5b8ef277.jpg'
import img2 from '@assets/stock_images/professional_busines_a06c76db.jpg'
import img3 from '@assets/stock_images/science_laboratory_r_e2d57639.jpg'
import img4 from '@assets/stock_images/graphic_design_works_1d906640.jpg'

export default function ContentRowExample() {
  const courses = [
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
      title: "Business Strategy Fundamentals",
      thumbnail: img2,
      duration: "6h 20m",
      difficulty: "Beginner" as const,
    },
    {
      id: "3",
      title: "Data Science with Python",
      thumbnail: img3,
      duration: "15h 30m",
      difficulty: "Advanced" as const,
      progress: 60,
    },
    {
      id: "4",
      title: "UI/UX Design Masterclass",
      thumbnail: img4,
      duration: "9h 15m",
      difficulty: "Intermediate" as const,
    },
  ];

  return <ContentRow title="Continue Watching" courses={courses} />
}
