import CourseCard from '../CourseCard'
import thumbnail from '@assets/stock_images/modern_office_worksp_5b8ef277.jpg'

export default function CourseCardExample() {
  return (
    <div className="w-80 p-4">
      <CourseCard
        id="1"
        title="Advanced JavaScript Patterns"
        thumbnail={thumbnail}
        duration="8h 30m"
        difficulty="Advanced"
        progress={45}
      />
    </div>
  )
}
