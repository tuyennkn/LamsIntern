"use client"
import Image from "next/image"
import { Calendar, ArrowRight } from "lucide-react"
import { blogPosts} from "@/src/data/mock-data"
import ArticleCard from "@/src/components/common/articalCard"

export function NewsClientPage() {
    return (
        <main>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary/90 to-secondary/90 text-white py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">Latest News & Updates</h1>
                    <p className="text-xl text-white/90 max-w-2xl">
                        Stay informed about LAMS Academy's latest developments, programs, and achievements.
                    </p>
                </div>
            </section>

            {/* News Grid */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-4">TOP STORIES</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <ArticleCard key={post.id} cardData={post} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-16 md:py-24 bg-muted/30">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Subscribe to Our Newsletter</h2>
                    <p className="text-lg text-foreground/70 mb-8">
                        Get the latest updates about new courses, events, and opportunities delivered to your inbox.
                    </p>
                    <div className="flex gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button className="bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </main>
  )
}