"use client"

import { useState } from "react"
import ProductGridSection from "./product-grid-section"

const categories = ["Formalwear", "Sneakers", "Deals", "Necklaces", "Streetwear"]

export default function FeaturedProductsSection() {
  const [activeCategory, setActiveCategory] = useState("Deals")

  return (
    <div className="bg-[#f9f9f9]">
      <div className="py-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 leading-7">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              <span className="text-[#e0622c] font-extrabold">Featured</span>{" "}
              <span className="text-gray-900 font-light italic">Products</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto px-2 sm:px-0">
              Explore the Hottest Trending Products from Our Most Wanted Collections
            </p>
          </div>

          {/* Category Navigation */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-8 sm:mb-12 px-2 sm:px-[130px]">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`font-medium text-sm sm:text-base transition-all duration-200 px-6 sm:px-10 py-3 sm:py-4 ${
                  activeCategory === category
                    ? "bg-[#e0622c] text-white rounded-full shadow-md"
                    : "text-gray-900 hover:text-[#e0622c]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <ProductGridSection />
    </div>
  )
}
