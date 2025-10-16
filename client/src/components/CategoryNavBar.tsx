import { Code2, Briefcase, Palette, Microscope, Languages, Calculator, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
}

const categories: Category[] = [
  { id: "all", name: "All", icon: Code2, color: "text-foreground" },
  { id: "programming", name: "Programming", icon: Code2, color: "text-blue-400" },
  { id: "business", name: "Business", icon: Briefcase, color: "text-green-400" },
  { id: "design", name: "Design", icon: Palette, color: "text-purple-400" },
  { id: "science", name: "Science", icon: Microscope, color: "text-red-400" },
  { id: "languages", name: "Languages", icon: Languages, color: "text-yellow-400" },
  { id: "math", name: "Mathematics", icon: Calculator, color: "text-indigo-400" },
];

export default function CategoryNavBar() {
  const [activeCategory, setActiveCategory] = useState("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    console.log('Category selected:', categoryId);
  };

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
      <div className="relative px-4 md:px-8 lg:px-12 py-4">
        {/* Scroll buttons */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur hidden md:flex"
          onClick={() => scroll('left')}
          data-testid="button-scroll-left"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        {/* Categories container */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto scrollbar-hide scroll-smooth px-8 md:px-12"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap
                  transition-all duration-200 border
                  ${isActive 
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20' 
                    : 'bg-card hover-elevate active-elevate-2 border-border'
                  }
                `}
                data-testid={`category-${category.id}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary-foreground' : category.color}`} />
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            );
          })}
        </div>

        <Button
          size="icon"
          variant="ghost"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur hidden md:flex"
          onClick={() => scroll('right')}
          data-testid="button-scroll-right"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
