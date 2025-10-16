import HeroBillboard from '../HeroBillboard'
import heroImage from '@assets/stock_images/student_learning_onl_1b0d7757.jpg'

export default function HeroBillboardExample() {
  return (
    <HeroBillboard
      title="Master Full-Stack Web Development"
      description="Learn to build modern web applications from scratch. This comprehensive course covers React, Node.js, databases, and deployment - everything you need to become a professional developer."
      category="Programming"
      instructor="Sarah Johnson"
      rating={4.8}
      students={125000}
      backgroundImage={heroImage}
    />
  )
}
