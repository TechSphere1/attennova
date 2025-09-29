import { useState } from "react";
import Navigation from "@/components/Navigation";
import Dashboard from "@/components/Dashboard";
import StudentDetails from "@/components/StudentDetails";
import FaceRecognition from "@/components/FaceRecognition";
import AttendanceReport from "@/components/AttendanceReport";
import Chatbot from "@/components/Chatbot";
import TrainData from "@/components/TrainData";

const Index = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "students":
        return <StudentDetails />;
      case "face-recognition":
        return <FaceRecognition />;
      case "attendance":
        return <AttendanceReport />;
      case "train-data":
        return <TrainData />;
      case "photos":
        return <div className="text-center py-12"><h2 className="text-2xl font-bold">Photos Gallery</h2><p className="text-muted-foreground">Coming soon...</p></div>;
      case "chatbot":
        return <Chatbot />;
      case "developer":
        return <div className="text-center py-12"><h2 className="text-2xl font-bold">Developer Information</h2><p className="text-muted-foreground">Coming soon...</p></div>;
      case "downloads":
        return <div className="text-center py-12"><h2 className="text-2xl font-bold">Downloads Center</h2><p className="text-muted-foreground">Coming soon...</p></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Navigation 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <main className="flex-1 lg:ml-0 p-6 nova-transition">
          <div className="max-w-7xl mx-auto">
            {renderActiveSection()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;