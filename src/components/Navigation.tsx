
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Menu, 
  Home, 
  Heart, 
  Sparkles, 
  BookOpen, 
  BarChart3, 
  LogIn,
  LogOut,
  User,
  Settings,
  Crown
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { useSubscription } from "@/hooks/useSubscription";
import SubscriptionStatus from "@/components/SubscriptionStatus";

interface NavigationProps {
  userRole?: 'child' | 'caregiver' | null;
  isAuthenticated?: boolean;
  showProfileCount?: boolean;
}

interface NavItem {
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
  badge?: number;
}

const Navigation = ({ userRole, isAuthenticated, showProfileCount = true }: NavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { profiles } = useChildProfiles();
  const { subscription, getRemainingPrompts } = useSubscription();
  const [isOpen, setIsOpen] = useState(false);

  // Use actual auth state if available, fallback to props
  const actuallyAuthenticated = user ? true : (isAuthenticated ?? false);
  const remainingPrompts = getRemainingPrompts();

  const childNavItems: NavItem[] = [
    { path: "/", icon: Home, label: "Home", description: "Start your journey" },
    { path: "/mood-selector", icon: Heart, label: "How I Feel", description: "Choose your mood" },
    { path: "/activity", icon: Sparkles, label: "Activity", description: "Fun activities" },
    { path: "/history", icon: BookOpen, label: "My Journey", description: "See your progress" },
  ];

  const caregiverNavItems: NavItem[] = [
    { path: "/", icon: Home, label: "Home", description: "Welcome back" },
    { path: "/dashboard", icon: BarChart3, label: "Dashboard", description: "Manage profiles", badge: profiles.length },
    { path: "/mood-selector", icon: Heart, label: "Mood Selector", description: "Help your child" },
    { path: "/resources", icon: BookOpen, label: "Resources", description: "Helpful guides" },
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
            className={`group flex items-center gap-3 px-4 py-3 rounded-xl font-poppins text-sm transition-all duration-200 relative ${
              isActive 
                ? 'bg-white/30 text-gray-800 font-semibold shadow-lg backdrop-blur-sm' 
                : 'text-gray-700 hover:bg-white/20 hover:text-gray-800'
            } ${mobile ? 'w-full justify-start' : ''}`}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <div className={mobile ? 'flex-1' : ''}>
              <div className="flex items-center gap-2">
                {item.label}
                {item.badge !== undefined && showProfileCount && (
                  <Badge 
                    variant="secondary" 
                    className="bg-sky-blue/20 text-sky-blue text-xs px-2 py-0.5"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
              {mobile && item.description && (
                <div className="text-xs text-gray-500 mt-1">{item.description}</div>
              )}
            </div>
            {isActive && (
              <div className="absolute right-2 w-2 h-2 bg-sky-blue rounded-full animate-pulse" />
            )}
          </Link>
        );
      })}
    </div>
  );

  return (
    <header className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-baloo font-bold text-gray-800 hover:text-sky-blue transition-colors group"
          >
            <span className="group-hover:animate-pulse">WonderWiz</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <NavItems />
            
            {actuallyAuthenticated ? (
              <div className="flex items-center gap-3 ml-6 pl-6 border-l border-white/20">
                {/* Subscription Status */}
                <SubscriptionStatus />
                
                {/* Usage Indicator for Free Users */}
                {subscription?.tier === 'free' && remainingPrompts !== -1 && (
                  <div className="flex items-center gap-1 text-xs font-poppins text-gray-600">
                    <span>{remainingPrompts} prompts left</span>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <Avatar className="w-9 h-9 border-2 border-white/30">
                    <AvatarFallback className="bg-sky-blue/20 text-sky-blue text-sm font-semibold">
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden lg:block">
                    <div className="text-sm font-poppins font-medium text-gray-800">
                      Welcome back!
                    </div>
                    {user?.email && (
                      <div className="text-xs text-gray-600">{user.email}</div>
                    )}
                  </div>
                </div>
                
                <Button
                  onClick={handleSignOut}
                  variant="ghost"
                  size="sm"
                  className="text-gray-700 hover:text-gray-800 hover:bg-white/20 transition-all duration-200"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3 ml-6 pl-6 border-l border-white/20">
                <Button
                  onClick={() => navigate("/pricing")}
                  variant="ghost"
                  size="sm"
                  className="text-coral-warm hover:text-coral-warm/80 hover:bg-coral-warm/10 transition-all duration-200 font-poppins"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  Start Free Trial
                </Button>
                <Button
                  onClick={() => navigate("/auth")}
                  variant="ghost"
                  size="sm"
                  className="text-gray-700 hover:text-gray-800 hover:bg-white/20 transition-all duration-200 font-poppins"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="hover:bg-white/20">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-80 bg-white/95 backdrop-blur-md border-l border-white/30"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-8">
                    <span className="text-xl font-baloo font-bold text-gray-800">
                      WonderWiz
                    </span>
                  </div>
                  
                  <nav className="flex-1 space-y-2">
                    <NavItems mobile />
                  </nav>

                  <div className="border-t border-gray-200 pt-6 space-y-4">
                    {actuallyAuthenticated ? (
                      <>
                        <div className="flex items-center gap-3 p-3 bg-sky-blue/10 rounded-xl">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-sky-blue/20 text-sky-blue text-sm">
                              <User className="w-4 h-4" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm font-poppins font-medium text-gray-800">
                              Welcome back!
                            </div>
                            {user?.email && (
                              <div className="text-xs text-gray-600">{user.email}</div>
                            )}
                          </div>
                        </div>
                        
                        {/* Mobile Subscription Status */}
                        <div className="p-3 bg-coral-warm/10 rounded-xl">
                          <SubscriptionStatus />
                        </div>
                        
                        <div className="space-y-2">
                          <Button
                            onClick={() => {
                              navigate("/dashboard");
                              setIsOpen(false);
                            }}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-gray-700 hover:text-gray-800 hover:bg-white/20"
                          >
                            <Settings className="w-4 h-4 mr-3" />
                            Settings & Profiles
                          </Button>
                          
                          <Button
                            onClick={handleSignOut}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-gray-700 hover:text-gray-800 hover:bg-white/20"
                          >
                            <LogOut className="w-4 h-4 mr-3" />
                            Sign Out
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-2">
                        <Button
                          onClick={() => {
                            navigate("/pricing");
                            setIsOpen(false);
                          }}
                          className="w-full bg-coral-warm hover:bg-coral-warm/90 text-white font-poppins"
                        >
                          <Crown className="w-4 h-4 mr-2" />
                          Start Free Trial
                        </Button>
                        <Button
                          onClick={() => {
                            navigate("/auth");
                            setIsOpen(false);
                          }}
                          variant="outline"
                          className="w-full font-poppins"
                        >
                          <LogIn className="w-4 h-4 mr-2" />
                          Sign In
                        </Button>
                      </div>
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
