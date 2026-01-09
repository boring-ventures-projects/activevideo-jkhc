"use client"

import { useState, useEffect, useRef } from "react"
import Image, { type ImageProps } from "next/image"
import { cn } from "@/lib/utils"

interface OptimizedImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  fallbackSrc?: string
  lowQualitySrc?: string
  loadingClassName?: string
}

export default function OptimizedImage({
  src,
  alt,
  className,
  fallbackSrc = "/placeholder.svg",
  lowQualitySrc,
  loadingClassName,
  priority = false,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(!priority)
  const [error, setError] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Use IntersectionObserver to only load when visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: "200px" },
    )

    if (imageRef.current) {
      observer.observe(imageRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  const handleLoad = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    setError(true)
    setIsLoading(false)
  }

  // Determine which source to use
  const imageSrc = error ? fallbackSrc : src

  // Show low quality placeholder while loading
  const blurSrc = lowQualitySrc || fallbackSrc

  return (
    <div ref={imageRef} className={cn("relative overflow-hidden", className)}>
      {/* Low quality placeholder */}
      {isLoading && !priority && (
        <div className={cn("absolute inset-0 bg-gray-200 animate-pulse", loadingClassName)}>
          {lowQualitySrc && (
            <Image
              src={blurSrc || "/placeholder.svg"}
              alt={alt}
              fill
              className="object-cover blur-md scale-105"
              sizes={props.sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
            />
          )}
        </div>
      )}

      {/* Main image - only load when visible or priority */}
      {(isVisible || priority) && (
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={cn("transition-opacity duration-300", isLoading && !priority ? "opacity-0" : "opacity-100")}
          {...props}
        />
      )}
    </div>
  )
}
