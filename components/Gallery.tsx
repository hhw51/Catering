"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Maximize, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GalleryItem {
  id: number
  type: "image" | "video"
  url: string
  title: string
  order: number
  created_at?: string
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
  const [erroredItems, setErroredItems] = useState<Set<number>>(new Set())
  const [isLoading, setIsLoading] = useState(true)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null)

  const sliderRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map())
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  const getActiveVideo = useCallback(() => {
    return videoRefs.current.get(currentIndex) ?? null
  }, [currentIndex])

  useEffect(() => {
    const fetchGalleryItems = async () => {
      try {
        const res = await fetch("/api/gallery")
        const data = await res.json()
        if (res.ok) {
          setItems(Array.isArray(data) ? data : [])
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

  // Preload adjacent image items for smooth transitions
  useEffect(() => {
    if (items.length > 0) {
      const preloadIndexes = [
        (currentIndex - 1 + items.length) % items.length,
        currentIndex,
        (currentIndex + 1) % items.length,
      ]

      preloadIndexes.forEach((index) => {
        const item = items[index]
        if (!loadedItems.has(index) && !erroredItems.has(index) && item?.type === "image") {
          const img = new Image()
          img.onload = () => {
            setLoadedItems((prev) => {
              const newSet = new Set(prev)
              newSet.add(index)
              return newSet
            })
          }
          img.onerror = () => {
            setErroredItems((prev) => {
              const newSet = new Set(prev)
              newSet.add(index)
              return newSet
            })
          }
          img.src = item.url
        }
      })
    }
  }, [currentIndex, items, loadedItems, erroredItems])

  // Autoplay functionality - pause during active video playback
  useEffect(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
      autoplayRef.current = null
    }

    const currentItem = items[currentIndex]
    const shouldAutoplay =
      !lightboxItem &&
      isPlaying &&
      items.length > 1 &&
      (currentItem?.type === "image" || (currentItem?.type === "video" && !isVideoPlaying))

    if (shouldAutoplay) {
      autoplayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length)
      }, autoplaySpeed)
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current)
        autoplayRef.current = null
      }
    }
  }, [isPlaying, autoplaySpeed, currentIndex, items.length, items, isVideoPlaying, lightboxItem])

  useEffect(() => {
    if (!lightboxItem) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [lightboxItem])

  const nextSlide = useCallback(() => {
    if (items.length === 0) return
    setCurrentIndex((prev) => (prev + 1) % items.length)
  }, [items.length])

  const prevSlide = useCallback(() => {
    if (items.length === 0) return
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length)
  }, [items.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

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

  const togglePlayPause = () => {
    const newPlayingState = !isPlaying
    setIsPlaying(newPlayingState)

    const activeVideo = getActiveVideo()
    if (activeVideo && items[currentIndex]?.type === "video") {
      if (newPlayingState) {
        activeVideo.play().catch(() => {})
      } else {
        activeVideo.pause()
      }
    }
  }

  const toggleVideoMute = () => {
    const nextMuted = !isVideoMuted
    setIsVideoMuted(nextMuted)
    const activeVideo = getActiveVideo()
    if (activeVideo) {
      activeVideo.muted = nextMuted
    }
  }

  const updateProgress = useCallback(() => {
    const video = getActiveVideo()
    if (video) {
      const { duration, currentTime } = video
      if (Number.isFinite(duration) && duration > 0) {
        setProgress((currentTime / duration) * 100)
      } else {
        setProgress(0)
      }
    }
  }, [getActiveVideo])

  const handleVideoPlay = useCallback(() => {
    setIsVideoPlaying(true)
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
      autoplayRef.current = null
    }
  }, [])

  const handleVideoEnded = useCallback(() => {
    setIsVideoPlaying(false)
    setProgress(0)
    setTimeout(() => {
      nextSlide()
    }, 500)
  }, [nextSlide])

  const handleVideoPause = useCallback(() => {
    setIsVideoPlaying(false)
  }, [])

  const toggleFullscreen = async () => {
    const activeVideo = getActiveVideo()
    if (!activeVideo) return

    try {
      if (!document.fullscreenElement) {
        await activeVideo.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.error("Error toggling fullscreen:", error)
    }
  }

  // Pause non-active videos, reset & bind events on the active video, and trigger play/pause
  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (idx !== currentIndex) {
        videoEl.pause()
        videoEl.currentTime = 0
      }
    })

    const activeVideo = getActiveVideo()
    setProgress(0)

    if (!activeVideo || items[currentIndex]?.type !== "video") {
      setIsVideoPlaying(false)
      return
    }

    activeVideo.currentTime = 0
    activeVideo.muted = isVideoMuted
    activeVideo.addEventListener("timeupdate", updateProgress)
    activeVideo.addEventListener("ended", handleVideoEnded)
    activeVideo.addEventListener("play", handleVideoPlay)
    activeVideo.addEventListener("pause", handleVideoPause)

    if (isPlaying) {
      activeVideo.play().catch(() => {})
    } else {
      activeVideo.pause()
    }

    return () => {
      activeVideo.removeEventListener("timeupdate", updateProgress)
      activeVideo.removeEventListener("ended", handleVideoEnded)
      activeVideo.removeEventListener("play", handleVideoPlay)
      activeVideo.removeEventListener("pause", handleVideoPause)
    }
  }, [currentIndex, items, isPlaying, isVideoMuted, getActiveVideo, updateProgress, handleVideoEnded, handleVideoPlay, handleVideoPause])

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
            {items.map((item, index) => {
              const isLoaded = loadedItems.has(index)
              const hasErrored = erroredItems.has(index)

              return (
                <div key={item.id} className="w-full flex-shrink-0 relative">
                  <div
                    className={`relative h-[400px] sm:h-[500px] md:h-[580px] lg:h-[640px] w-full overflow-hidden bg-neutral-950 ${
                      item.type === "image" ? "cursor-pointer" : ""
                    }`}
                    onClick={() => {
                      if (item.type === "image") {
                        setLightboxItem(item)
                      }
                    }}
                  >
                    {item.type === "image" ? (
                      <>
                        <img
                          src={hasErrored ? "/placeholder.svg" : item.url || "/placeholder.svg"}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45 pointer-events-none"
                        />
                        <img
                          src={hasErrored ? "/placeholder.svg" : item.url || "/placeholder.svg"}
                          alt={item.title}
                          onLoad={() => {
                            setLoadedItems((prev) => {
                              const newSet = new Set(prev)
                              newSet.add(index)
                              return newSet
                            })
                          }}
                          onError={() => {
                            setErroredItems((prev) => {
                              const newSet = new Set(prev)
                              newSet.add(index)
                              return newSet
                            })
                          }}
                          className={`relative z-10 w-full h-full object-contain transition-opacity duration-500 ${
                            isLoaded || hasErrored ? "opacity-100" : "opacity-0"
                          }`}
                          loading={Math.abs(index - currentIndex) <= 1 ? "eager" : "lazy"}
                        />
                      </>
                    ) : (
                      <video
                        ref={(el) => {
                          if (el) {
                            videoRefs.current.set(index, el)
                          } else {
                            videoRefs.current.delete(index)
                          }
                        }}
                        src={item.url}
                        className="relative z-10 w-full h-full object-contain"
                        muted={isVideoMuted}
                        playsInline
                        preload={Math.abs(index - currentIndex) <= 1 ? "auto" : "none"}
                      />
                    )}

                    {/* Loading overlay */}
                    {!isLoaded && !hasErrored && item.type === "image" && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-br from-rose-100 to-rose-200 dark:from-gray-800 dark:to-gray-900">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600"></div>
                      </div>
                    )}

                    {/* Gradient overlay for better text readability */}
                    <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                    {/* Title overlay */}
                    <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-6 pointer-events-none">
                      <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold drop-shadow-lg">{item.title}</h3>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Navigation Arrows */}
          {showArrows && items.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 sm:bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 h-9 w-9 sm:h-12 sm:w-12 rounded-full shadow-lg"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 sm:bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 h-9 w-9 sm:h-12 sm:w-12 rounded-full shadow-lg"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
            </>
          )}

          {/* Control Buttons */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 flex gap-1.5 sm:gap-2 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
            {/* Play/Pause Button */}
            <Button
              variant="ghost"
              size="icon"
              className="bg-black/30 sm:bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-8 w-8 sm:h-10 sm:w-10 rounded-full"
              onClick={togglePlayPause}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>

            {/* Expand Image Button (only show for images) */}
            {currentItem?.type === "image" && (
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/30 sm:bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-8 w-8 sm:h-10 sm:w-10 rounded-full"
                onClick={() => setLightboxItem(currentItem)}
                aria-label="Expand image"
              >
                <Maximize className="h-4 w-4" />
              </Button>
            )}

            {/* Video Mute Button (only show for videos) */}
            {currentItem?.type === "video" && (
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/30 sm:bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-8 w-8 sm:h-10 sm:w-10 rounded-full"
                onClick={toggleVideoMute}
                aria-label={isVideoMuted ? "Unmute video" : "Mute video"}
              >
                {isVideoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            )}

            {/* Fullscreen Button (only show for videos) */}
            {currentItem?.type === "video" && (
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/30 sm:bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20 h-8 w-8 sm:h-10 sm:w-10 rounded-full"
                onClick={toggleFullscreen}
                aria-label="Fullscreen video"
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
        {currentItem?.type === "video" && (
          <div className="absolute bottom-0 left-0 right-0 z-30 h-1 bg-white/20">
            <div
              className="h-full bg-rose-600 transition-all duration-100 ease-linear"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxItem(null)
            }
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-50 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          <img
            src={lightboxItem.url || "/placeholder.svg"}
            alt={lightboxItem.title}
            className="max-h-[90vh] max-w-[95vw] object-contain rounded-lg shadow-2xl"
          />

          {lightboxItem.title && (
            <p className="mt-3 text-center text-white text-base sm:text-lg font-medium max-w-[90vw]">
              {lightboxItem.title}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default BeautifulGallery
