import Image from "next/image"
import { ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  // First row
  {
    id: 1,
    image: "/products/handbag-beige.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 2,
    image: "/products/handbag-butterfly.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 3,
    image: "/products/handbag-cherry.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  // Second row
  {
    id: 4,
    image: "/products/handbag-tan-structured.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 5,
    image: "/products/handbag-white-luxury.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 6,
    image: "/products/handbag-white-crossbody.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
]

export default function ProductGridSection() {
  return (
    <div className="bg-[#f9f9f9] py-2.5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Handbags</h2>
          <div className="flex items-center text-gray-700 hover:text-[#e0622c] cursor-pointer transition-colors">
            <span className="text-lg font-medium mr-2">View More</span>
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow px-8 py-8 my-[] mx-[]">
              {/* Product Image with more padding */}
              <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden mb-4">
                <Image src={product.image || "/placeholder.svg"} alt={product.title} fill className="object-cover" />
              </div>

              {/* Product Info */}
              <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-500">{product.daysAgo}</span>
                  <Heart className="h-6 w-6 text-[#e0622c] fill-current cursor-pointer" />
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl font-black text-gray-900">{product.price}</span>
                  <span className="text-lg text-gray-400 line-through">{product.originalPrice}</span>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.title}</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>

                <Button className="w-full bg-[#e0622c] hover:bg-[#c55424] text-white rounded-lg font-semibold text-base px-14 py-4">
                  Add to cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
