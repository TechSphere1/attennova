import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, ScanFace, TrendingUp, Clock, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Students",
      value: "1,247",
      change: "+12%",
      icon: Users,
      color: "text-nova-blue"
    },
    {
      title: "Present Today",
      value: "1,089",
      change: "87.3%",
      icon: CheckCircle,
      color: "text-success"
    },
    {
      title: "Face Scans",
      value: "15,632",
      change: "+5.2%",
      icon: ScanFace,
      color: "text-nova-teal"
    },
    {
      title: "Attendance Rate",
      value: "94.2%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "text-nova-purple"
    }
  ];

  const recentActivity = [
    { student: "John Smith", time: "09:15 AM", status: "Present", dept: "CSE" },
    { student: "Emily Davis", time: "09:12 AM", status: "Present", dept: "ECE" },
    { student: "Michael Brown", time: "09:08 AM", status: "Present", dept: "IT" },
    { student: "Sarah Wilson", time: "09:05 AM", status: "Present", dept: "CSE" },
  ];

  return (
    <div className="space-y-6 fade-in">
      {/* Hero Section */}
      <Card className="relative overflow-hidden nova-shadow-strong">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative nova-glass p-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-white mb-4">
              Welcome to AttenNova
            </h1>
            <p className="text-lg text-white/90 mb-6">
              Advanced real-time attendance monitoring with facial recognition technology.
              Monitor, track, and analyze student attendance with precision and ease.
            </p>
            <Button size="lg" className="nova-gradient hover:opacity-90">
              <ScanFace className="mr-2 h-5 w-5" />
              Start Face Recognition
            </Button>
          </div>
        </div>
      </Card>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="nova-shadow nova-transition hover:nova-shadow-strong">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-success">↗ {stat.change}</span> from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card className="nova-shadow">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Add New Student
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <ScanFace className="mr-2 h-4 w-4" />
              Capture Training Data
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="nova-shadow">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest attendance entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{activity.student}</p>
                    <p className="text-xs text-muted-foreground">{activity.dept} Department</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-success">{activity.status}</p>
                    <p className="text-xs text-muted-foreground flex items-center">
                      <Clock className="mr-1 h-3 w-3" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;