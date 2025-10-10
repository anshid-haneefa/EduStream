import { Search, Bell, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-lg" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl md:text-3xl font-bold text-primary font-display" data-testid="text-logo">
            EduStream
          </h1>
          <nav className="hidden md:flex items-center gap-6">
            <button className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-all" data-testid="link-home">
              Home
            </button>
            <button className="text-sm font-medium text-muted-foreground hover-elevate px-3 py-2 rounded-md transition-all" data-testid="link-courses">
              Courses
            </button>
            <button className="text-sm font-medium text-muted-foreground hover-elevate px-3 py-2 rounded-md transition-all" data-testid="link-my-learning">
              My Learning
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {searchOpen ? (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search courses..."
                className="w-64 pl-10 bg-background/50 backdrop-blur border-muted"
                autoFocus
                onBlur={() => setSearchOpen(false)}
                data-testid="input-search"
              />
            </div>
          ) : (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setSearchOpen(true)}
              data-testid="button-search-toggle"
            >
              <Search className="w-5 h-5" />
            </Button>
          )}
          <Button size="icon" variant="ghost" data-testid="button-notifications">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" className="gap-2" data-testid="button-profile">
            <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <ChevronDown className="w-4 h-4 hidden md:block" />
          </Button>
        </div>
      </div>
    </header>
  );
}
