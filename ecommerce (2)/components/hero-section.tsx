import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HeroSection() {
  return (
    <div className="bg-[#FEF3EC] w-full flex justify-center">
      <div className="w-full max-w-[1440px] h-auto md:h-[320px] flex flex-col justify-center">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between h-full">
          {/* Text Section */}
          <div className="w-full md:w-1/2 text-center md:text-left px-4 sm:px-6 lg:px-8 pt-8 md:pt-0">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-800 leading-tight italic"
              style={{ fontFamily: "Geomanist, sans-serif" }}
            >
              Get Up to <span className="font-bold text-[#008080]">20% OFF</span> on
              <br />
              <span className="italic">First Order</span>
            </h1>
            <p className="mt-4 text-gray-600 text-base sm:text-lg">
              Your first order just got better—save up to 20% today.
            </p>
            <Button className="mt-6 sm:mt-8 bg-[#E87A3F] hover:bg-[#d96d34] text-white rounded-full px-8 py-4 text-sm sm:text-base font-semibold">
              View Products
            </Button>
          </div>

          {/* Image Section */}
          <div className="w-full md:w-1/2 h-[280px] sm:h-[300px] md:h-full relative mt-6 md:mt-0">
            <Image
              src="/hero-women.png"
              alt="Group of five smiling women in pink and red outfits"
              fill
              priority
              className="object-contain object-center md:object-right-bottom"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
