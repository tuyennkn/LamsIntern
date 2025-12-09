"use client"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

interface ArticleCardProps {
    cardData: {
        id: number;
        title: string;
        category: string;
        excerpt: string;
        image: string;
    }
}

function ArticleCard({ cardData }: ArticleCardProps) {
    return (
        <div className="bg-muted/50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 bg-muted">
                <Image
                    src={cardData.image || "/placeholder.svg"}
                    alt={cardData.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                />
            </div>
            <div className="p-6">
                <p className="text-sm font-medium text-secondary mb-3">{cardData.category}</p>
                <h3 className="text-xl font-bold mb-3 line-clamp-2">{cardData.title}</h3>
                <p className="text-foreground/70 mb-4 line-clamp-2">{cardData.excerpt}</p>
                <button className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-2">
                    Read More <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    )
}

export default ArticleCard