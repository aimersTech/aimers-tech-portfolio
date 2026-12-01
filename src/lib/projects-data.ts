import commerceCoreImg from '@/assests/commerce-core.png'
import foodmanImg from '@/assests/foodman.png'
import ecomerce from '@/assests/e-comerce.png'
import { StaticImageData } from 'next/image'

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string | StaticImageData
  technologies: string[]
  features: string[]
  gallery: string[]
  liveDemo: string
  category: string
  duration: string
  client: string
}

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Commerce Core",
    description:
      "A full-stack e-commerce platform for curated fashion, bridal collections, festive wear, and everyday essentials with nationwide cash-on-delivery.",
    longDescription:
      "Commerce Core is a modern full-stack e-commerce platform built for online retail in Bangladesh, featuring curated fashion, bridal sarees, festive wear, and lifestyle collections. It delivers a bilingual storefront with advanced filtering, wishlist and cart management, and reliable nationwide cash-on-delivery.",
    image: commerceCoreImg,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Bilingual storefront (English & Bengali)",
      "Category, age-group, and price-range filtering",
      "Shopping cart and wishlist management",
      "Nationwide Cash on Delivery support",
      "Product search by title or description",
      "Customer sign-in and order management",
      "SEO-optimized product and category pages",
      "Responsive mobile-first shopping experience",
    ],
    gallery: [],
    liveDemo: "https://commercecoreshop.vercel.app/",
    category: "E-Commerce",
    duration: "3 months",
    client: "Commerce Core",
  },
  {
    id: "2",
    title: "FoodMan",
    description:
      "A fast food delivery web app and PWA for ordering biryani, burgers, pizza, and local dishes from top kitchens with fixed zone delivery fees.",
    longDescription:
      "FoodMan is an installable food delivery web application designed for fast, convenient ordering across Dhaka. Users can browse popular dishes and local kitchens, filter by cuisine, manage their cart, and track orders with transparent fixed-zone delivery pricing.",
    image: foodmanImg,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PWA"],
    features: [
      "Browse dishes and local kitchens",
      "Category filtering across popular cuisines",
      "Search, sort, and filter popular foods",
      "Fixed zone delivery fee calculation",
      "Interactive cart and order tracking",
      "Installable Progressive Web App (PWA)",
      "User profile and order history",
      "Mobile-first navigation experience",
    ],
    gallery: [],
    liveDemo: "https://food-man-mu.vercel.app/",
    category: "Food Delivery & PWA",
    duration: "2 months",
    client: "FoodMan Express",
  },
  {
    id: "3",
    title: "HisabKitab",
    description:
      "All-in-one inventory, sales, purchase, and accounting platform built for shops and retail businesses.",
    longDescription:
      "HisabKitab is an all-in-one business management and accounting platform designed to help shop owners streamline daily operations. It brings inventory tracking, sales, purchases, and financial bookkeeping together in an installable web and mobile experience.",
    image: ecomerce,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PWA"],
    features: [
      "Inventory and stock level management",
      "Sales and purchase tracking",
      "Business accounting and ledger management",
      "Phone number and password authentication",
      "Installable Progressive Web App (PWA)",
      "Companion mobile app integration",
      "Real-time business insights",
      "Responsive dashboard for shop owners",
    ],
    gallery: [],
    liveDemo: "https://hisabkitabweb.vercel.app/",
    category: "Business & Accounting",
    duration: "3 months",
    client: "HisabKitab",
  },
]

export function getProjectById(id: string): Project | undefined {
  return projectsData.find((project) => project.id === id)
}

export function getProjectsByCategory(category: string): Project[] {
  return projectsData.filter((project) => project.category === category)
}
