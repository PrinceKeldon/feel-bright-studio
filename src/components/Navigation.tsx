
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Menu, 
  Home, 
  Heart, 
  Sparkles, 
  BookOpen, 
  BarChart3, 
  LogIn,
  LogOut,
  User
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface NavigationProps {
  userRole?: 'child' | 'caregiver' | null;
  isAuthenticated?: boolean;
}

const Navigation = ({ userRole, isAuthenticated }: NavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Use actual auth state if available, fallback to props
  const actuallyAuthenticated = user ? true : (isAuthenticated ?? false);

  const childNavItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/mood-selector", icon: Heart, label: "How I Feel" },
    { path: "/activity", icon: Sparkles, label: "Activity" },
    { path: "/history", icon: BookOpen, label: "My Journey" },
  ];

  const caregiverNavItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/dashboard", icon: BarChart3, label: "Dashboard" },
    { path: "/mood-selector", icon: Heart, label: "Mood Selector" },
    { path: "/resources", icon: BookOpen, label: "Resources" },
  ];

  const navItems = userRole === 'caregiver' ? caregiverNavItems : childNavItems;

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
    setIsOpen(false);
  };

  const NavItems = ({ mobile = false }) => (
    <div className={`flex ${mobile ? 'flex-col space-y-2' : 'space-x-1'}`}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => mobile && setIsOpen(false)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-poppins text-sm transition-colors ${
              isActive 
                ? 'bg-white/20 text-gray-800 font-medium' 
                : 'text-gray-700 hover:bg-white/10 hover:text-gray-800'
            }`}
          >
            <Icon className="w-4 h-4" />
            {item.label}
          </Link>
        );
      })}
    </div>
  );

  return (
    <header className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-baloo font-bold text-gray-800 hover:text-sky-blue transition-colors"
          >
            WonderWiz
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <NavItems />
            
            {actuallyAuthenticated ? (
              <div className="flex items-center gap-3 ml-6 pl-6 border-l border-white/20">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-sky-blue/20 text-sky-blue text-sm">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <Button
                  onClick={handleSignOut}
                  variant="ghost"
                  size="sm"
                  className="text-gray-700 hover:text-gray-800 hover:bg-white/10"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => navigate("/auth")}
                variant="ghost"
                size="sm"
                className="ml-6 pl-6 border-l border-white/20 text-gray-700 hover:text-gray-800 hover:bg-white/10"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64 bg-white/95 backdrop-blur-md">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-8">
                    <span className="text-xl font-baloo font-bold text-gray-800">
                      WonderWiz
                    </span>
                  </div>
                  
                  <nav className="flex-1">
                    <NavItems mobile />
                  </nav>

                  <div className="border-t border-gray-200 pt-4">
                    {actuallyAuthenticated ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-sky-blue/20 text-sky-blue text-sm">
                              <User className="w-4 h-4" />
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-poppins text-gray-700">
                            {user?.email}
                          </span>
                        </div>
                        <Button
                          onClick={handleSignOut}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-gray-700 hover:text-gray-800"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Sign Out
                        </Button>
                      </div>
                    ) : (
                      <Button
                        onClick={() => {
                          navigate("/auth");
                          setIsOpen(false);
                        }}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-gray-700 hover:text-gray-800"
                      >
                        <LogIn className="w-4 h-4 mr-2" />
                        Sign In
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
