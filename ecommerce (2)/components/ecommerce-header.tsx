"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Check, ChevronDown, Heart, Info, Menu, ShoppingCart, User } from "lucide-react"

export default function EcommerceHeader() {
  return (
    <header className="w-full bg-white text-gray-800">
      {/* Top Bar */}
      <div className="bg-[#E87A3F] text-white text-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10">
          <div className="flex items-center space-x-2">
            <Check className="h-4 w-4" />
            <span>Free Shipping On All Orders Over $50</span>
          </div>
          {/* Hide these on mobile */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-1 cursor-pointer hover:opacity-80">
              <span>Eng</span>
              <ChevronDown className="h-4 w-4" />
            </div>
            <div className="flex items-center space-x-1 cursor-pointer hover:opacity-80">
              <span>USD</span>
              <ChevronDown className="h-4 w-4" />
            </div>
            <a href="#" className="hover:opacity-80">
              Privacy Policy
            </a>
            <a href="#" className="flex items-center space-x-1 hover:opacity-80">
              <Info className="h-4 w-4" />
              <span>Need Help</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20 lg:h-24">
          {/* Logo */}
          <div className="text-2xl lg:text-3xl font-bold">
            <span className="text-[#E87A3F]">Souk</span>
            <span className="text-[#008080]">Loop</span>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            <Button variant="outline" className="relative h-12 px-4 rounded-lg bg-transparent">
              <ShoppingCart className="h-6 w-6" />
              <span className="ml-2 hidden sm:inline">Cart</span>
              <span className="absolute -top-1 -right-1 bg-[#E87A3F] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                2
              </span>
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-lg bg-transparent">
              <Heart className="h-6 w-6" />
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-lg bg-transparent">
              <User className="h-6 w-6" />
            </Button>
            <Button variant="primary" className="bg-[#E87A3F] hover:bg-[#d96d34] text-white px-6 text-base font-semibold h-11 w-[135px] rounded-3xl font-geomanist">
              Sell
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center space-x-2">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <Heart className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-6 w-6" />
            </Button>

            {/* Hamburger Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 sm:w-80">
                <div className="flex flex-col space-y-4 mt-6">
                  <a href="#" className="text-[#E87A3F] font-semibold">Women</a>
                  <a href="#" className="hover:text-[#E87A3F]">Men</a>
                  <a href="#" className="hover:text-[#E87A3F]">Kids</a>
                  <a href="#" className="hover:text-[#E87A3F]">Handbags</a>
                  <a href="#" className="hover:text-[#E87A3F]">Occasional</a>
                  <Button className="mt-4 bg-[#E87A3F] text-white rounded-full">
                    Log in / Sign up
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Navigation Bar (Desktop Only) */}
      <div className="bg-white shadow-sm hidden lg:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Button variant="outline" className="h-12 px-4 rounded-lg border-gray-300 bg-transparent">
              <Menu className="h-6 w-6 mr-2" />
              <span className="font-medium">All Categories</span>
            </Button>
            <nav className="flex items-center space-x-8 text-base">
              <a href="#" className="text-[#E87A3F] font-semibold border-b-2 border-[#E87A3F] pb-1">
                Women
              </a>
              <a href="#" className="hover:text-[#E87A3F]">Men</a>
              <a href="#" className="hover:text-[#E87A3F]">Kids</a>
              <a href="#" className="hover:text-[#E87A3F]">Handbags</a>
              <a href="#" className="hover:text-[#E87A3F]">Occasional</a>
            </nav>
          </div>
          <Button
            variant="outline"
            className="bg-[#FEF3EC] border-[#FEF3EC] text-[#E87A3F] hover:bg-[#fde8d9] h-12 px-6 rounded-full text-base font-medium"
          >
            Log in / Sign up
          </Button>
        </div>
      </div>
    </header>
  )
}
