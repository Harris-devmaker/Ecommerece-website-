export default function ShopByPriceSection() {
  const priceRanges = [
    { label: "Under", price: "$10", range: "under-10" },
    { label: "Under", price: "$20", range: "under-20" },
    { label: "Under", price: "$30", range: "under-30" },
  ]

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 w-max mx-auto">Shop by price</h2>
        </div>

        {/* Price Range Cards */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 max-w-5xl mx-auto">
          {priceRanges.map((range, index) => (
            <div
              key={index}
              className="bg-[#f9f9f9] rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group w-full sm:w-[280px] md:w-[320px] h-[180px] flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-3xl text-gray-700 font-normal">{range.label} </span>
                <span className="text-3xl text-gray-900 font-bold">{range.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
