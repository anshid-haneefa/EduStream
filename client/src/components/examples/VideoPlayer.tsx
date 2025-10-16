import VideoPlayer from '../VideoPlayer'
import thumbnail from '@assets/stock_images/student_learning_onl_1b0d7757.jpg'

export default function VideoPlayerExample() {
  return (
    <div className="max-w-5xl p-4">
      <VideoPlayer
        thumbnail={thumbnail}
        title="Introduction to Web Development"
      />
    </div>
  )
}
