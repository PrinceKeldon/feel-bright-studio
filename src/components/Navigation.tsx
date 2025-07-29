
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Users, BookOpen, LogIn, User, Menu, X } from "lucide-react";

interface NavigationProps {
  userRole?: 'child' | 'caregiver' | null;
  isAuthenticated?: boolean;
}

const Navigation = ({ userRole = null, isAuthenticated = false }: NavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const childNavItems = [
    { path: "/mood-selector", label: "How I Feel", icon: Heart },
    { path: "/history", label: "My Journey", icon: Sparkles },
  ];

  const caregiverNavItems = [
    { path: "/dashboard", label: "Dashboard", icon: User },
    { path: "/history", label: "Child's Journey", icon: Heart },
    { path: "/resources", label: "Resources", icon: BookOpen },
  ];

  const publicNavItems = [
    { path: "/resources", label: "Resources", icon: BookOpen },
    { path: "/", label: "Parents", icon: Users },
    { path: "/", label: "Educators", icon: BookOpen },
  ];

  const getNavItems = () => {
    if (userRole === 'child') return childNavItems;
    if (userRole === 'caregiver' && isAuthenticated) return caregiverNavItems;
    return publicNavItems;
  };

  const navItems = getNavItems();

  const handleAuthAction = () => {
    if (isAuthenticated) {
      // TODO: Implement logout
      navigate("/");
    } else {
      navigate("/auth");
    }
  };

  return (
    <nav className="relative z-10 p-6 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
        <Sparkles className="w-8 h-8 text-sky-blue" />
        <h1 className="text-2xl font-baloo font-bold text-gray-800">WonderWizAI</h1>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6">
        {navItems.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            className={`font-poppins hover:bg-white/50 ${
              isActive(item.path) ? 'bg-white/50 text-sky-blue' : ''
            }`}
            onClick={() => navigate(item.path)}
          >
            <item.icon className="w-4 h-4 mr-2" />
            {item.label}
          </Button>
        ))}
        
        {/* Auth Button */}
        {userRole !== 'child' && (
          <Button
            variant="outline"
            className="font-poppins bg-white/80 hover:bg-white"
            onClick={handleAuthAction}
          >
            <LogIn className="w-4 h-4 mr-2" />
            {isAuthenticated ? 'Logout' : 'Login'}
          </Button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/90 backdrop-blur-md border-t border-white/20 p-6 md:hidden">
          <div className="flex flex-col space-y-4">
            {navItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                className={`font-poppins justify-start ${
                  isActive(item.path) ? 'bg-white/50 text-sky-blue' : ''
                }`}
                onClick={() => {
                  navigate(item.path);
                  setIsMobileMenuOpen(false);
                }}
              >
                <item.icon className="w-4 h-4 mr-2" />
                {item.label}
              </Button>
            ))}
            
            {userRole !== 'child' && (
              <Button
                variant="outline"
                className="font-poppins justify-start"
                onClick={() => {
                  handleAuthAction();
                  setIsMobileMenuOpen(false);
                }}
              >
                <LogIn className="w-4 h-4 mr-2" />
                {isAuthenticated ? 'Logout' : 'Login'}
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
