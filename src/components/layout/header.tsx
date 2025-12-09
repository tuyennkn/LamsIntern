"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">LA</span>
            </div>
            <span className="text-primary hidden sm:inline">LAMS</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex gap-8">
            <Link
              href="/"
              className={`font-medium transition-colors ${
                isActive("/") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              Home
            </Link>
            <Link
              href="/news"
              className={`font-medium transition-colors ${
                isActive("/news") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              News
            </Link>
            <Link
              href="/contact"
              className={`font-medium transition-colors ${
                isActive("/contact") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <Link
              href="/"
              className={`font-medium transition-colors py-2 ${
                isActive("/") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/news"
              className={`font-medium transition-colors py-2 ${
                isActive("/news") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              onClick={() => setIsOpen(false)}
            >
              News
            </Link>
            <Link
              href="/contact"
              className={`font-medium transition-colors py-2 ${
                isActive("/contact") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
