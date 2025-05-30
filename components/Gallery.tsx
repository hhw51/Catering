"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GalleryItem {
  id: string
  type: "image" | "video"
  url: string
  title: string
  thumbnail?: string
}

interface BeautifulGalleryProps {
  autoplay?: boolean
  autoplaySpeed?: number
  showArrows?: boolean
  showDots?: boolean
  className?: string
}

const BeautifulGallery: React.FC<BeautifulGalleryProps> = ({
  autoplay = true,
  autoplaySpeed = 5000,
  showArrows = true,
  showDots = true,
  className = "",
}) => {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoplay)
  const [isVideoMuted, setIsVideoMuted] = useState(true)
  const [loadedItems, setLoadedItems] = useState<Set<number>>(new Set())
  const [isLoading, setIsLoading] = useState(true)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [videoDuration, setVideoDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const sliderRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  // Mock data - replace with your API call
  useEffect(() => {
    const fetchGalleryItems = async () => {
      try {
        const res = await fetch("/api/gallery")
        const data = await res.json()
        if (res.ok) {
          setItems(data)
        } else {
          console.error("Error fetching gallery items:", data)
        }
      } catch (error) {
        console.error("Error fetching gallery items:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchGalleryItems()
  }, [])

  // Preload adjacent items for smooth transitions
  useEffect(() => {
    if (items.length > 0) {
      const preloadIndexes = [
        (currentIndex - 1 + items.length) % items.length,
        currentIndex,
        (currentIndex + 1) % items.length,
      ]

      preloadIndexes.forEach((index) => {
        if (!loadedItems.has(index) && items[index]?.type === "image") {
          const img = new Image()
          img.onload = () => {
            setLoadedItems((prev) => {
              const newSet = new Set(prev)
              newSet.add(index)
              return newSet
            })
          }
          img.src = items[index].url
        }
      })
    }
  }, [currentIndex, items, loadedItems])

  // Autoplay functionality - pause during video playback
  useEffect(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
    }

    // Only start autoplay for images or when video is paused/ended
    const currentItem = items[currentIndex]
    const shouldAutoplay =
      isPlaying &&
      items.length > 1 &&
      (currentItem?.type === "image" || (currentItem?.type === "video" && videoRef.current?.paused))

    if (shouldAutoplay) {
      autoplayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length)
      }, autoplaySpeed)
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current)
      }
    }
  }, [isPlaying, autoplaySpeed, currentIndex])

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      nextSlide()
    } else if (isRightSwipe) {
      prevSlide()
    }
  }

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length)
  }, [items.length])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length)
  }, [items.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const togglePlayPause = () => {
    const newPlayingState = !isPlaying
    setIsPlaying(newPlayingState)

    if (videoRef.current && items[currentIndex].type === "video") {
      if (newPlayingState) {
        videoRef.current.play()
      } else {
        videoRef.current.pause()
      }
    }
  }

  const toggleVideoMute = () => {
    setIsVideoMuted(!isVideoMuted)
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted
    }
  }

  const updateProgress = () => {
    if (videoRef.current) {
      const duration = videoRef.current.duration
      const currentTime = videoRef.current.currentTime
      setVideoDuration(duration)
      setProgress((currentTime / duration) * 100)
    }
  }

  const handleVideoPlay = () => {
    setIsVideoPlaying(true)
    // Clear autoplay when video starts playing
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
    }
  }

  const handleVideoEnded = () => {
    setIsVideoPlaying(false)
    setProgress(0)
    // Auto advance to next slide when video ends
    setTimeout(() => {
      nextSlide()
    }, 500) // Small delay for smooth transition
  }

  const handleVideoPause = () => {
    setIsVideoPlaying(false)
  }

  const toggleFullscreen = async () => {
    if (!videoRef.current) return

    try {
      if (!document.fullscreenElement) {
        await videoRef.current.requestFullscreen()
        setIsFullscreen(true)
      } else {
        await document.exitFullscreen()
        setIsFullscreen(false)
      }
    } catch (error) {
      console.error("Error toggling fullscreen:", error)
    }
  }

  const handleFullscreenChange = () => {
    setIsFullscreen(!!document.fullscreenElement)
  }

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.addEventListener("timeupdate", updateProgress)
      video.addEventListener("ended", handleVideoEnded)
      video.addEventListener("play", handleVideoPlay)
      video.addEventListener("pause", handleVideoPause)
      document.addEventListener("fullscreenchange", handleFullscreenChange)

      // Reset video when slide changes
      video.currentTime = 0
      setProgress(0)
    }

    return () => {
      if (video) {
        video.removeEventListener("timeupdate", updateProgress)
        video.removeEventListener("ended", handleVideoEnded)
        video.removeEventListener("play", handleVideoPlay)
        video.removeEventListener("pause", handleVideoPause)
      }
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
    }
  }, [currentIndex, nextSlide])

  if (isLoading) {
    return (
      <div className="gallery-container">
        <div className="flex items-center justify-center h-96 bg-gradient-to-br from-rose-100 to-rose-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600"></div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="gallery-container">
        <div className="flex items-center justify-center h-96 bg-gradient-to-br from-rose-100 to-rose-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl">
          <p className="text-gray-600 dark:text-gray-400 text-lg">No items available in the gallery</p>
        </div>
      </div>
    )
  }

  const currentItem = items[currentIndex]

  return (
    <div className={`gallery-container ${className}`}>
      <div className="relative group">
        {/* Main Gallery Container */}
        <div
          ref={sliderRef}
          className="relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Gallery Items */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {items.map((item, index) => (
              <div key={item.id} className="w-full flex-shrink-0 relative">
                <div className="aspect-video relative overflow-hidden">
                  {item.type === "image" ? (
                    <img
                      src={item.url || "/placeholder.svg"}
                      alt={item.title}
                      className={`w-full h-full object-cover transition-opacity duration-500 ${
                        loadedItems.has(index) ? "opacity-100" : "opacity-0"
                      }`}
                      loading={Math.abs(index - currentIndex) <= 1 ? "eager" : "lazy"}
                    />
                  ) : (
                    <video
                      ref={index === currentIndex ? videoRef : null}
                      className="w-full h-full object-cover"
                      autoPlay={index === currentIndex && isPlaying}
                      muted={isVideoMuted}
                      playsInline
                      preload={Math.abs(index - currentIndex) <= 1 ? "auto" : "none"}
                    >
                      <source src={item.url} type="video/mp4" />
                    </video>
                  )}

                  {/* Loading overlay */}
                  {!loadedItems.has(index) && item.type === "image" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-rose-100 to-rose-200 dark:from-gray-800 dark:to-gray-900">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600"></div>
                    </div>
                  )}

                  {/* Gradient overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl md:text-2xl font-bold drop-shadow-lg">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {showArrows && items.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 h-12 w-12 rounded-full shadow-lg"
                onClick={prevSlide}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 h-12 w-12 rounded-full shadow-lg"
                onClick={nextSlide}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}

          {/* Control Buttons */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {/* Play/Pause Button */}
            <Button
              variant="ghost"
              size="icon"
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-10 w-10 rounded-full"
              onClick={togglePlayPause}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>

            {/* Video Mute Button (only show for videos) */}
            {currentItem.type === "video" && (
              <Button
                variant="ghost"
                size="icon"
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-10 w-10 rounded-full"
                onClick={toggleVideoMute}
              >
                {isVideoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            )}

            {/* Fullscreen Button (only show for videos) */}
            {currentItem.type === "video" && (
              <Button
                variant="ghost"
                size="icon"
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-10 w-10 rounded-full"
                onClick={toggleFullscreen}
              >
                <Maximize className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Dots Navigation */}
        {showDots && items.length > 1 && (
          <div className="flex justify-center mt-6 gap-2">
            {items.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-rose-600 scale-125 shadow-lg"
                    : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                }`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        )}

        {/* Progress Bar */}
        {currentItem.type === "video" && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div
              className="h-full bg-rose-600 transition-all duration-100 ease-linear"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default BeautifulGallery
