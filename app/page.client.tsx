
"use client"
import Image from "next/image"
import { ArrowRight, BookOpen, Globe, Lightbulb, Percent } from "lucide-react"
import { blogPosts, whyLam} from "@/src/data/mock-data"
import ArticleCard from "@/src/components/common/articalCard"
export function ClientPage() {
    return (
        <main>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-r from-primary/90 to-secondary/90 text-white py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <p className="text-lg text-white/80 mb-2">Quality Education for Everyone</p>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
                                Advance your profession and enhance your abilities
                            </h1>
                            <p className="text-xl text-white/90 mb-8 text-balance">
                                Access world-class online courses, certificates, and executive programs designed for professional
                                growth.
                            </p>
                            <div className="flex gap-4 flex-wrap">
                                <button className="bg-white text-primary font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                                    About us
                                </button>
                                <button className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors  flex items-center gap-2">
                                    Free Consultation <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 hidden md:block">
                            <div className="bg-white/10 backdrop-blur rounded-2xl border border-white/20">
                                <Image
                                    src="/anhnen.jpg"
                                    alt="Students learning online at LAMS Academy"
                                    width={900}
                                    height={800}
                                    className="rounded-lg w-full"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision, Mission, Philosophy */}
            <section className="min-h-screen bg-gradient-to-r from-primary/10 to-secondary/10">
                {/* Hero Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-32 pb-12">
                    <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 text-foreground">Our Core Values</h1>
                </div>

                {/* Features Grid */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Vision Card */}
                        <div className="group">
                            <div className="relative h-full">
                                <div className="bg-card border-2 border-border hover:border-primary rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 cursor-pointer">
                                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <span className="text-primary-foreground font-bold text-lg">01</span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Vision</h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                                        Become a global leader in accessible education, recognised for our commitment to excellence,
                                        affordability, and inclusivity.
                                    </p>

                                    <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full group-hover:w-24 transition-all duration-300"></div>
                                </div>
                            </div>
                        </div>

                        {/* Mission Card */}
                        <div className="group md:pt-8">
                            <div className="relative h-full">
                                <div className="bg-card border-2 border-border hover:border-primary rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 cursor-pointer">
                                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <span className="text-primary-foreground font-bold text-lg">02</span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Mission</h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                                        Democratise education by providing accessible, affordable, high-quality education that empowers
                                        learners worldwide to succeed.
                                    </p>

                                    <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full group-hover:w-24 transition-all duration-300"></div>
                                </div>
                            </div>
                        </div>

                        {/* Philosophy Card */}
                        <div className="group">
                            <div className="relative h-full">
                                <div className="bg-card border-2 border-border hover:border-primary rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 cursor-pointer">
                                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <span className="text-primary-foreground font-bold text-lg">03</span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Philosophy</h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                                        Founded on the principles of affordability, quality, and inclusivity, LAMS believes in the
                                        transformative power of education.
                                    </p>

                                    <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full group-hover:w-24 transition-all duration-300"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-16">FULL ACCREDITATION</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: "50%",
                                title: "International Learners",
                            },
                            {
                                icon: "70%",
                                title: "Flexible Learning",
                            },
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="flex justify-center mb-4 text-4xl font-bold text-primary">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                            </div>
                        ))}
                    </div>
                    <div className="hidden lg:block text-lg text-foreground/80 text-center leading-relaxed mb-8 mt-16">
                        LAMS works in partnership with recognized educational bodies to ensure that our programmes meet high academic and industry standards. Our qualifications are designed to align with international frameworks, giving students confidence that the education they receive is credible, reputable, and globally relevant. Through ongoing quality assurance and collaboration with trusted awarding organisations, we maintain a strong commitment to academic excellence and continuous improvement.
                    </div>
                </div>
            </section>

            {/* Why Choose LAMS */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white md:pl-20  lg:pl-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 **justify-between**">
                    {/* LEFT SIDE */}
                    <div className="lg:w-5/12 flex flex-col justify-center">
                        <h2 className="text-4xl font-bold mb-6">
                            Why Choose LAMS?
                        </h2>
                        <p className="text-white/70 text-foreground/70 leading-relaxed">
                            At LAMS, we believe that quality education should empower rather than limit.
                            Our institution is built around the values of accessibility, innovation,
                            and real-world relevance — ensuring every learner gains the knowledge,
                            confidence, and practical skills needed to thrive in today’s global environment.
                            Whether you are starting your academic journey or advancing your career,
                            LAMS provides a supportive pathway toward meaningful success.
                        </p>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="lg:w-7/12 flex flex-col gap-10">

                        {whyLam.map((item, i) => (
                            <div
                                key={i}
                                className="flex items-start gap-6 transition-transform duration-300 hover:scale-[1.05]"
                            >
                                <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">{item.title}</h3>
                                    <p className="text-white/70 mt-2">{item.description}</p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-4">Latest Blog</h2>
                    <p className="text-center text-foreground/70 mb-12">Stay updated with insights and tips for your career</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <ArticleCard key={post.id} cardData={post} />
                        ))}
                    </div>
                </div>
            </section>
            {/* Newsletter Section */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 to-secondary/10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-4">Find Your Dream Course</h2>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-full">
                        <input
                            type="text"
                            placeholder="Search for courses..."
                            className="flex-1 px-6 py-3 rounded-lg border border-primary/20 focus:outline-none focus:border-primary"
                        />
                        <button className="bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="py-16 md:py-24 bg-muted/30">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-8">Who We Are</h2>
                    <p className="text-lg text-foreground/80 text-center leading-relaxed mb-8">
                        LAMS Academy is an international institution based in London, offering flexible and affordable pathways in
                        business, technology, science, and professional development. We integrate modern teaching methods with
                        practical, real-world skills to prepare learners for successful global careers. Our academy embraces
                        diversity, welcoming students from all backgrounds—from young learners to working professionals and
                        international applicants seeking meaningful opportunities for growth.
                    </p>
                </div>
            </section>
        </main>
    )
}