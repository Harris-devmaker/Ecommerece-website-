import { Button } from "@/components/ui/button"
import { ChevronDown, MapPin } from "lucide-react"

export default function SearchSection() {
  return (
    <div className="bg-[#fdf7f4] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-stretch gap-4 w-full">
          {/* Country Selector */}
          <div className="flex items-center bg-white rounded-full shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow w-full md:w-[500px] px-6 py-4 text-left">
            <MapPin className="h-5 w-5 text-gray-500 mr-2" />
            <span className="text-gray-700 font-medium">Select Country</span>
            <ChevronDown className="h-4 w-4 text-gray-500 ml-auto" />
          </div>

          {/* Search Input + Button (stacked on mobile) */}
          <div className="flex flex-col md:flex-row flex-1 gap-4">
            <input
              type="text"
              placeholder="Find cars, fashion, Grocery and more..."
              className="w-full px-6 py-4 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#E87A3F] focus:border-transparent text-gray-700 placeholder-gray-500 text-base"
            />

            <Button className="bg-[#E87A3F] hover:bg-[#d96d34] text-white px-8 py-4 rounded-full font-semibold text-base shadow-sm hover:shadow-md transition-all w-full md:w-auto h-[56px]">
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
