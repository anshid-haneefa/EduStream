import { Search, X, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useState } from "react";

interface SearchSuggestion {
  id: string;
  title: string;
  category: string;
}

export default function SearchInterface() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const suggestions: SearchSuggestion[] = [
    { id: "1", title: "React Advanced Patterns", category: "Programming" },
    { id: "2", title: "Machine Learning Basics", category: "Data Science" },
    { id: "3", title: "Business Analytics", category: "Business" },
  ];

  const filters = [
    { id: "beginner", label: "Beginner", type: "difficulty" },
    { id: "intermediate", label: "Intermediate", type: "difficulty" },
    { id: "advanced", label: "Advanced", type: "difficulty" },
    { id: "short", label: "< 5 hours", type: "duration" },
    { id: "medium", label: "5-20 hours", type: "duration" },
    { id: "long", label: "20+ hours", type: "duration" },
    { id: "video", label: "Video", type: "content" },
    { id: "article", label: "Article", type: "content" },
    { id: "project", label: "Project", type: "content" },
  ];

  const toggleFilter = (filterId: string) => {
    setSelectedFilters(prev =>
      prev.includes(filterId)
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    );
    console.log('Filter toggled:', filterId);
  };

  const clearFilters = () => {
    setSelectedFilters([]);
    console.log('Filters cleared');
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    console.log('Search query:', value);
  };

  return (
    <div className="relative">
      {/* Search Bar */}
      <div className={`relative transition-all duration-300 ${
        isExpanded ? 'w-full md:w-96' : 'w-full md:w-64'
      }`}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Search courses, instructors, topics..."
          className="pl-10 pr-10 bg-card/50 backdrop-blur border-border"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          data-testid="input-search-main"
        />
        {searchQuery && (
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            onClick={() => {
              setSearchQuery("");
              setIsExpanded(false);
            }}
            data-testid="button-clear-search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Chips */}
      {isExpanded && (
        <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={clearFilters}
              data-testid="button-filters-toggle"
            >
              <Filter className="w-3.5 h-3.5" />
              Filters
              {selectedFilters.length > 0 && (
                <Badge variant="secondary" className="ml-1 px-1.5 py-0 text-xs">
                  {selectedFilters.length}
                </Badge>
              )}
            </Button>

            {filters.map((filter) => (
              <Badge
                key={filter.id}
                variant={selectedFilters.includes(filter.id) ? "default" : "outline"}
                className="cursor-pointer hover-elevate active-elevate-2 transition-all"
                onClick={() => toggleFilter(filter.id)}
                data-testid={`filter-chip-${filter.id}`}
              >
                {filter.label}
                {selectedFilters.includes(filter.id) && (
                  <X className="w-3 h-3 ml-1" />
                )}
              </Badge>
            ))}
          </div>

          {selectedFilters.length > 0 && (
            <button
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              onClick={clearFilters}
              data-testid="button-clear-all-filters"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Search Suggestions */}
      {isExpanded && searchQuery && (
        <Card className="absolute top-full left-0 right-0 mt-2 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200" data-testid="search-suggestions">
          <div className="space-y-1">
            {suggestions
              .filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((suggestion) => (
                <button
                  key={suggestion.id}
                  className="w-full text-left px-3 py-2 rounded-md hover-elevate active-elevate-2 transition-all"
                  onClick={() => {
                    setSearchQuery(suggestion.title);
                    console.log('Selected suggestion:', suggestion.title);
                  }}
                  data-testid={`suggestion-${suggestion.id}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{suggestion.title}</p>
                      <p className="text-xs text-muted-foreground">{suggestion.category}</p>
                    </div>
                    <Search className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              ))}
          </div>
        </Card>
      )}
    </div>
  );
}
