import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, Bot, User, HelpCircle } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm AttenNova's assistant. I can help you with using the attendance monitoring system. What would you like to know?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const quickQuestions = [
    "How do I add a new student?",
    "How does face recognition work?",
    "How to download attendance reports?",
    "How to train the face recognition model?",
    "What file formats are supported?",
    "How to view photos?",
  ];

  const botResponses = {
    "how do i add a new student": "To add a new student:\n1. Go to 'Student Details' section\n2. Click 'Add New Student' button\n3. Fill in the student information (name, roll number, semester, department, email)\n4. Click 'Save Student'\n\nMake sure all required fields are filled before saving!",
    
    "how does face recognition work": "Our face recognition system works in 3 steps:\n1. **Capture**: Camera captures your face\n2. **Process**: AI analyzes facial features\n3. **Match**: Compares with trained database\n\nThe system achieves 95%+ accuracy and processes faces in under 2 seconds!",
    
    "how to download attendance reports": "To download attendance reports:\n1. Go to 'Attendance' section\n2. Set filters (date, department, etc.)\n3. Click 'Download Excel' for .xlsx format\n4. Or click 'Download CSV' for .csv format\n\nReports include all student data with timestamps and status.",
    
    "how to train the face recognition model": "To train the face recognition model:\n1. Go to 'Train Data' section\n2. Click 'Capture Training Data'\n3. Add student details (name, roll number)\n4. Take multiple face photos (different angles)\n5. Click 'Save Training Data'\n\nTip: Take 5-10 photos for better accuracy!",
    
    "what file formats are supported": "Supported formats:\n**Export**: Excel (.xlsx), CSV (.csv)\n**Images**: JPEG (.jpg), PNG (.png)\n**Import**: CSV for bulk student data\n\nAll downloads are automatically formatted for easy viewing.",
    
    "how to view photos": "To view photos:\n1. Go to 'Photos' section\n2. Browse by student or date\n3. Click on any photo to view full size\n4. Use search to find specific photos\n\nAll captured training and recognition photos are stored here.",
    
    "default": "I can help you with:\n• Adding and managing students\n• Using face recognition\n• Downloading attendance reports\n• Training the AI model\n• Understanding file formats\n• Viewing photos and data\n\nTry asking about any of these topics!"
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate bot response
    setTimeout(() => {
      const normalizedInput = inputMessage.toLowerCase();
      let response = botResponses.default;
      
      for (const [key, value] of Object.entries(botResponses)) {
        if (key !== 'default' && normalizedInput.includes(key)) {
          response = value;
          break;
        }
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: response,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputMessage("");
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <MessageCircle className="h-8 w-8 text-nova-blue" />
          AttenNova Help Chat
        </h1>
        <p className="text-muted-foreground">Get instant help with using the attendance monitoring system</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Questions */}
        <div className="lg:col-span-1">
          <Card className="nova-shadow">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Quick Questions
              </CardTitle>
              <CardDescription>Click on a question to ask</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-left h-auto p-3 whitespace-normal"
                  onClick={() => handleQuickQuestion(question)}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="nova-shadow h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-nova-blue" />
                Chat Assistant
                <Badge className="bg-success text-success-foreground ml-auto">Online</Badge>
              </CardTitle>
            </CardHeader>
            
            {/* Messages */}
            <CardContent className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 pr-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      {message.isBot && (
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-nova-blue to-nova-teal flex items-center justify-center flex-shrink-0">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                      )}
                      
                      <div className={`max-w-[70%] ${message.isBot ? 'order-1' : 'order-2'}`}>
                        <div className={`p-3 rounded-lg ${
                          message.isBot 
                            ? 'bg-muted text-foreground' 
                            : 'nova-gradient text-white'
                        }`}>
                          <p className="whitespace-pre-line">{message.text}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      
                      {!message.isBot && (
                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              
              {/* Input */}
              <div className="flex gap-2 mt-4">
                <Input
                  placeholder="Type your question here..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="nova-gradient"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Help Topics */}
      <Card className="nova-shadow">
        <CardHeader>
          <CardTitle>Common Help Topics</CardTitle>
          <CardDescription>Browse help topics by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Student Management</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Adding new students</li>
                <li>• Editing student details</li>
                <li>• Managing departments</li>
              </ul>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Face Recognition</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Camera setup</li>
                <li>• Recognition accuracy</li>
                <li>• Troubleshooting scans</li>
              </ul>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Reports & Data</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Downloading reports</li>
                <li>• File formats</li>
                <li>• Data filtering</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Chatbot;