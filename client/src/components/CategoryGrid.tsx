import { Code2, Briefcase, Palette, Microscope, Languages, Calculator } from "lucide-react";

const categories = [
  { id: "programming", name: "Programming", icon: Code2, color: "from-blue-500 to-cyan-500" },
  { id: "business", name: "Business", icon: Briefcase, color: "from-green-500 to-emerald-500" },
  { id: "design", name: "Design", icon: Palette, color: "from-purple-500 to-pink-500" },
  { id: "science", name: "Science", icon: Microscope, color: "from-red-500 to-orange-500" },
  { id: "languages", name: "Languages", icon: Languages, color: "from-yellow-500 to-amber-500" },
  { id: "math", name: "Mathematics", icon: Calculator, color: "from-indigo-500 to-violet-500" },
];

export default function CategoryGrid() {
  return (
    <div className="px-4 md:px-8 lg:px-12 py-8">
      <h2 className="text-2xl md:text-3xl font-semibold font-display mb-6" data-testid="text-categories-title">
        Browse by Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              className="group relative aspect-square rounded-lg overflow-hidden hover-elevate active-elevate-2 transition-all"
              data-testid={`button-category-${category.id}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80`} />
              <div className="relative h-full flex flex-col items-center justify-center gap-3 p-4">
                <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                <span className="text-sm md:text-base font-semibold text-white text-center" data-testid={`text-category-${category.id}`}>
                  {category.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
