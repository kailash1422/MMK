"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ServiceCard } from "./service-card"
import { Utensils, Gift, Monitor, Leaf, Salad, Package, Sprout } from "lucide-react"

const data = {
  Food: [
    {
      title: "Bulk Breakfast for Offices",
      description: "Nutritious, timely corporate breakfast with customizable menus.",
      icon: <Utensils className="h-5 w-5" />,
      imageQuery: "office breakfast trays healthy meals",
    },
    {
      title: "Healthy Meal Plans",
      description: "Balanced, wholesome options for teams and events.",
      icon: <Salad className="h-5 w-5" />,
      imageQuery: "healthy meal trays corporate catering",
    },
  ],
  Gifts: [
    {
      title: "Luxury Gift Hampers",
      description: "Premium hampers with curated products for every occasion.",
      icon: <Gift className="h-5 w-5" />,
      imageQuery: "luxury gift hamper packaging",
    },
    {
      title: "Bulk Gift Packaging",
      description: "Elegant wrapping and branding for corporate gifting.",
      icon: <Package className="h-5 w-5" />,
      imageQuery: "bulk gift packaging boxes",
    },
  ],
  IT: [
    {
      title: "Business Website Design",
      description: "Fast, modern websites to elevate your brand presence.",
      icon: <Monitor className="h-5 w-5" />,
      imageQuery: "website mockups responsive design",
    },
  ],
  Gardening: [
    {
      title: "Garden Products",
      description: "Plants, seeds, fertilizers, and cocopeat for lush growth.",
      icon: <Leaf className="h-5 w-5" />,
      imageQuery: "garden products plants seeds fertilizers",
    },
    {
      title: "Grow Kits",
      description: "Beginner-friendly kits with everything you need to start.",
      icon: <Sprout className="h-5 w-5" />,
      imageQuery: "home grow kits gardening",
    },
  ],
}

export function ServiceTabs() {
  return (
    <Tabs defaultValue="Food" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="Food">Food</TabsTrigger>
        <TabsTrigger value="Gifts">Gifts</TabsTrigger>
        <TabsTrigger value="IT">IT</TabsTrigger>
        <TabsTrigger value="Gardening">Gardening</TabsTrigger>
      </TabsList>

      {Object.entries(data).map(([key, items]) => (
        <TabsContent key={key} value={key}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <ServiceCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
                imageQuery={item.imageQuery}
              />
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
