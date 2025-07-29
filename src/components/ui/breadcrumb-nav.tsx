
import { ChevronRight, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface BreadcrumbItem {
  label: string;
  path: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
}

const BreadcrumbNav = ({ items }: BreadcrumbNavProps) => {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center space-x-2 mb-6">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/")}
        className="font-poppins text-gray-600 hover:text-sky-blue p-1"
      >
        <Home className="w-4 h-4" />
      </Button>
      
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(item.path)}
            className={`font-poppins text-sm ${
              index === items.length - 1 
                ? 'text-sky-blue font-semibold' 
                : 'text-gray-600 hover:text-sky-blue'
            } p-1`}
          >
            {item.label}
          </Button>
        </div>
      ))}
    </nav>
  );
};

export default BreadcrumbNav;
