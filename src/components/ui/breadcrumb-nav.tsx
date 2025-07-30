
import { ChevronRight, Home } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface BreadcrumbItem {
  label: string;
  path: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface BreadcrumbNavProps {
  items?: BreadcrumbItem[];
  showHome?: boolean;
}

const BreadcrumbNav = ({ items = [], showHome = true }: BreadcrumbNavProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Auto-generate breadcrumbs if none provided
  const getBreadcrumbs = (): BreadcrumbItem[] => {
    if (items.length > 0) return items;
    
    const path = location.pathname;
    const segments = path.split('/').filter(Boolean);
    
    const routeMap: Record<string, string> = {
      'dashboard': 'Dashboard',
      'mood-selector': 'How I Feel',
      'activity': 'Activity',
      'history': 'My Journey',
      'resources': 'Resources',
      'auth': 'Sign In',
      'child': 'Child Profile',
      'analytics': 'Analytics'
    };

    return segments.map((segment, index) => {
      const pathUpToSegment = '/' + segments.slice(0, index + 1).join('/');
      return {
        label: routeMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1),
        path: pathUpToSegment
      };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  if (!showHome && breadcrumbs.length === 0) return null;

  return (
    <nav 
      className="flex items-center space-x-2 mb-6 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30"
      aria-label="Breadcrumb navigation"
    >
      {showHome && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/")}
          className="font-poppins text-gray-600 hover:text-sky-blue p-2 rounded-full hover:bg-white/50 transition-all duration-200"
          aria-label="Go to home"
        >
          <Home className="w-4 h-4" />
        </Button>
      )}
      
      {breadcrumbs.map((item, index) => (
        <div key={`${item.path}-${index}`} className="flex items-center space-x-2">
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(item.path)}
            className={`font-poppins text-sm transition-all duration-200 rounded-full px-3 py-1 ${
              index === breadcrumbs.length - 1 
                ? 'text-sky-blue font-semibold bg-sky-blue/10' 
                : 'text-gray-600 hover:text-sky-blue hover:bg-white/50'
            }`}
            aria-current={index === breadcrumbs.length - 1 ? "page" : undefined}
          >
            {item.icon && <item.icon className="w-4 h-4 mr-2" />}
            {item.label}
          </Button>
        </div>
      ))}
    </nav>
  );
};

export default BreadcrumbNav;
