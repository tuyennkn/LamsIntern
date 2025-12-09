import { Award, Users, BookOpen, Clock, Lightbulb, Globe } from "lucide-react"

export const blogPosts = [
  {
    id: 1,
    title: "Choosing the Right Certificate Program for Your Career Goals",
    category: "Others",
    excerpt: "Learn how to select the perfect certificate program that aligns with your career objectives.",
    image: "/chung-chi.jpg",
  },
  {
    id: 2,
    title: "The Benefits of Short Courses for Busy Professionals",
    category: "Others",
    excerpt: "Discover how short courses can help you develop new skills without disrupting your career.",
    image: "/bang.jpg",
  },
  {
    id: 3,
    title: "Maximising Career Growth with LAMS Online Courses",
    category: "Others",
    excerpt: "Explore strategies to leverage LAMS courses for accelerated career advancement.",
    image: "/thangtien.jpg",
  },
]

export const stats = [
  { icon: Award, label: "Qualified Instructors", value: "20+" },
  { icon: Users, label: "Worldwide Students", value: "1490+" },
  { icon: BookOpen, label: "Courses", value: "100+" },
  { icon: Clock, label: "Years' Experience", value: "10+" },
]

export const newsArticles = [
  {
    id: 1,
    title: "LAMS Academy Launches AI & Data Science Specialization",
    date: "December 2024",
    category: "Announcement",
    excerpt:
      "We are excited to announce the launch of our comprehensive AI & Data Science program, designed to equip professionals with cutting-edge skills.",
    image: "/artificial-intelligence-data-science.jpg",
  },
  {
    id: 2,
    title: "500+ Students Complete Business Management Certification",
    date: "November 2024",
    category: "Milestone",
    excerpt:
      "A milestone achievement as our Business Management program reaches 500+ successful completions this year.",
    image: "/business-students-graduation.jpg",
  },
  {
    id: 3,
    title: "New Partnership with Leading Tech Companies",
    date: "October 2024",
    category: "Partnership",
    excerpt:
      "LAMS Academy partners with top technology companies to ensure our curriculum stays aligned with industry demands.",
    image: "/technology-partnership-collaboration.jpg",
  },
  {
    id: 4,
    title: "Scholarships Available for Underprivileged Students",
    date: "September 2024",
    category: "Opportunity",
    excerpt: "We are opening 100 full scholarship positions for deserving students from underprivileged backgrounds.",
    image: "/education-scholarship-opportunity.jpg",
  },
  {
    id: 5,
    title: "LAMS Academy Expands to 50 Countries",
    date: "August 2024",
    category: "Growth",
    excerpt: "Celebrating our expansion as we now serve students in over 50 countries across all continents.",
    image: "/global-expansion-world-map.jpg",
  },
  {
    id: 6,
    title: "Virtual Career Fair 2024 - Connect with Employers",
    date: "July 2024",
    category: "Event",
    excerpt:
      "Join our annual virtual career fair where students meet with top employers and explore job opportunities.",
    image: "/career-fair-job-opportunity.jpg",
  },
]

export const whyLam = [
  {
    icon: <Lightbulb className="w-10 h-10 text-accent/90" />,
    title: "Affordable Tuition",
    description: "Access world-class education at prices that work for your budget.",
  },
  {
    icon: <BookOpen className="w-10 h-10 text-white/70" />,
    title: "Flexible Learning",
    description: "Study at your own pace with courses designed around your schedule.",
  },
  {
    icon: <Globe className="w-10 h-10 text-accent/90" />,
    title: "Globally Focused",
    description: "Join learners from around the world and gain international perspective.",
  },
]