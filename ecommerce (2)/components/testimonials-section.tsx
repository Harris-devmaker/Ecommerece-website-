"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Image from "next/image"
import { useCallback, useEffect, useState } from "react"

const testimonials = [
  // ...same testimonials data...
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(true)

  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials]

  // Adjust cardWidth and gap based on screen width
  const [cardWidth, setCardWidth] = useState(365.3)
  const gap = 24
  const slideWidth = cardWidth + gap

  // Update card width responsively
  useEffect(() => {
    function updateCardWidth() {
      if (window.innerWidth < 640) {
        setCardWidth(window.innerWidth - 48) // 24px padding both sides
      } else if (window.innerWidth < 1024) {
        setCardWidth(300)
      } else {
        setCardWidth(365.3)
      }
    }
    updateCardWidth()
    window.addEventListener("resize", updateCardWidth)
    return () => window.removeEventListener("resize", updateCardWidth)
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => prev + 1)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => prev - 1)
  }, [])

  useEffect(() => {
    if (currentIndex >= testimonials.length * 2) {
      setTimeout(() => {
        setIsTransitioning(false)
        setCurrentIndex(testimonials.length)
        setTimeout(() => setIsTransitioning(true), 50)
      }, 500)
    } else if (currentIndex <= 0) {
      setTimeout(() => {
        setIsTransitioning(false)
        setCurrentIndex(testimonials.length)
        setTimeout(() => setIsTransitioning(true), 50)
      }, 500)
    }
  }, [currentIndex])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  useEffect(() => {
    setCurrentIndex(testimonials.length)
  }, [])

  return (
    <div className="bg-[#f9f9f9] py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full overflow-hidden">
        {/* Header */}
        <div className="text-center mb-12 px-2 sm:px-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            <span className="text-gray-900 font-light italic">Clients</span>{" "}
            <span className="text-[#e0622c] font-bold">Testimonials</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Our clients' success is our pride, hear what they have to say.
          </p>
        </div>

        {/* Slider */}
        <div className="relative mb-12">
          <div className="flex justify-center">
            <div
              className={`flex gap-6 ${isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}`}
              style={{
                transform: `translateX(-${currentIndex * slideWidth}px)`,
                width: `${extendedTestimonials.length * slideWidth}px`,
              }}
            >
              {extendedTestimonials.map((testimonial, index) => (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="flex-shrink-0"
                  style={{ width: `${cardWidth}px` }}
                >
                  <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm h-auto sm:h-[380.6px]">
                    {/* Profile */}
                    <div className="flex items-start mb-4">
                      <div className="w-10 h-10 rounded-full overflow-hidden mr-3 flex-shrink-0">
                        <Image
                          src={testimonial.profileImage || "/placeholder.svg"}
                          alt={testimonial.name}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-900 text-xs sm:text-sm">{testimonial.name}</h3>
                        <p className="text-gray-500 text-xs mb-1">{testimonial.location}</p>
                        <div className="flex items-center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-[#e0622c] fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Text */}
                    <p className="text-gray-700 text-xs sm:text-sm mb-4 leading-relaxed">{testimonial.text}</p>

                    {/* Product Image */}
                    <div className="aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden">
                      <Image
                        src={testimonial.productImage || "/placeholder.svg"}
                        alt="Product"
                        width={288}
                        height={216}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center space-x-4 px-2 sm:px-0">
          <Button
            onClick={prevSlide}
            size="icon"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F4C2A7] hover:bg-[#F0B89A] text-white border-0 shadow-none"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          <Button
            onClick={nextSlide}
            size="icon"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E87A3F] hover:bg-[#d96d34] text-white border-0 shadow-none"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
