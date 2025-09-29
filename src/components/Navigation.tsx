import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Users, 
  ScanFace, 
  Calendar, 
  MessageCircle, 
  Database, 
  Images, 
  User, 
  Download,
  LogOut,
  Menu,
  X
} from "lucide-react";

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Navigation = ({ activeSection, onSectionChange }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: Calendar },
    { id: "students", label: "Student Details", icon: Users },
    { id: "face-recognition", label: "Face Recognition", icon: ScanFace },
    { id: "attendance", label: "Attendance", icon: Calendar },
    { id: "train-data", label: "Train Data", icon: Database },
    { id: "photos", label: "Photos", icon: Images },
    { id: "chatbot", label: "Help Chat", icon: MessageCircle },
    { id: "developer", label: "Developer Info", icon: User },
    { id: "downloads", label: "Downloads", icon: Download },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="nova-glass nova-shadow"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation Sidebar */}
      <Card className={`
        fixed lg:relative left-0 top-0 h-screen w-64 
        nova-glass nova-shadow-strong z-40 transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold nova-gradient bg-clip-text text-transparent">
              AttenNova
            </h1>
            <p className="text-sm text-muted-foreground">Attendance Monitoring</p>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "ghost"}
                  className={`w-full justify-start nova-transition ${
                    activeSection === item.id 
                      ? "nova-gradient text-white" 
                      : "hover:bg-secondary"
                  }`}
                  onClick={() => {
                    onSectionChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* Exit Button */}
          <div className="mt-6">
            <Button
              variant="outline"
              className="w-full justify-start text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => {
                if (window.confirm("Are you sure you want to exit AttenNova?")) {
                  window.close();
                }
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Exit System
            </Button>
          </div>
        </div>
      </Card>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation;