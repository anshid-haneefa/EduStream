import { Home, Search, BookMarked, User } from "lucide-react";
import { useState } from "react";

export default function MobileNavigation() {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "my-learning", label: "My Learning", icon: BookMarked },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-border">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                console.log('Tab selected:', tab.id);
              }}
              className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              data-testid={`tab-${tab.id}`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
              <span className="text-xs font-medium">{tab.label}</span>
              {isActive && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
