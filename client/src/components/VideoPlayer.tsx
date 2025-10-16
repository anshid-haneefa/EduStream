import { Play, Pause, Volume2, VolumeX, Settings, Maximize, SkipBack, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

interface VideoPlayerProps {
  thumbnail: string;
  title: string;
}

export default function VideoPlayer({ thumbnail, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(25);
  const [volume, setVolume] = useState(70);

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden group" data-testid="video-player">
      <img
        src={thumbnail}
        alt={title}
        className={`w-full h-full object-cover transition-opacity ${isPlaying ? 'opacity-40' : 'opacity-100'}`}
      />

      {!isPlaying && (
        <button
          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => setIsPlaying(true)}
          data-testid="button-play-overlay"
        >
          <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center hover-elevate active-elevate-2">
            <Play className="w-10 h-10 ml-1" />
          </div>
        </button>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="space-y-3">
          <Slider
            value={[progress]}
            onValueChange={(value) => setProgress(value[0])}
            max={100}
            step={1}
            className="w-full"
            data-testid="slider-progress"
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsPlaying(!isPlaying)}
                data-testid="button-play-pause"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-skip-back">
                <SkipBack className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-skip-forward">
                <SkipForward className="w-5 h-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsMuted(!isMuted)}
                data-testid="button-mute"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </Button>
              <Slider
                value={[volume]}
                onValueChange={(value) => setVolume(value[0])}
                max={100}
                step={1}
                className="w-24"
                data-testid="slider-volume"
              />
              <span className="text-sm ml-2" data-testid="text-time">
                12:45 / 51:20
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" data-testid="button-settings">
                <Settings className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-fullscreen">
                <Maximize className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
