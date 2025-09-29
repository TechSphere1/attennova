import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, FileText, Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import serverAddress from "@/lib/address";

const AttendanceReport = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const { toast } = useToast();

  function fillMissingFields(data) {
    const defaultData = {
      rollNo: "",
      name: "",
      department: "",
      semester: "",
      checkIn: "",
      checkOut: "",
      status: "",
      duration: ""
    };

    // Merge the default data with the provided data
    return { ...defaultData, ...data };
  }


  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`${serverAddress}report`, { method: 'GET', headers: { 'ngrok-skip-browser-warning': 'json' } });
      const data = await response.text();
      const rows = data.trim().split('\n'); // Split into rows
      const headers = rows[0].split(',');  // Extract headers

      const parsedData = rows.slice(1).map(row => {
        const values = row.split(',');
        return {
          rollNo: values[0],
          name: values[1],
          duration: values[2],
          status: values[3]
        };
      });
      // // const newData = fillMissingFields(parsedData);
      const newData = parsedData.map(item => fillMissingFields(item));
      console.log("Parsed CSV as objects:", newData);
      setAttendanceData(newData);
    }
    fetchData();


  }, []);

  // let attendanceData = [
  //   {
  //     rollNo: "CSE2021001",
  //     name: "John Smith",
  //     department: "Computer Science",
  //     semester: "7th",
  //     checkIn: "09:15 AM",
  //     checkOut: "05:30 PM",
  //     status: "Present",
  //     duration: "8h 15m"
  //   },
  //   {
  //     rollNo: "ECE2021002",
  //     name: "Emily Davis",
  //     department: "Electronics & Communication",
  //     semester: "6th",
  //     checkIn: "09:12 AM",
  //     checkOut: "05:25 PM",
  //     status: "Present",
  //     duration: "8h 13m"
  //   },
  //   {
  //     rollNo: "IT2021003",
  //     name: "Michael Brown",
  //     department: "Information Technology",
  //     semester: "5th",
  //     checkIn: "10:45 AM",
  //     checkOut: "05:20 PM",
  //     status: "Late",
  //     duration: "6h 35m"
  //   },
  //   {
  //     rollNo: "CSE2021004",
  //     name: "Sarah Wilson",
  //     department: "Computer Science",
  //     semester: "7th",
  //     checkIn: "—",
  //     checkOut: "—",
  //     status: "Absent",
  //     duration: "—"
  //   },
  // ];

  const filteredData = attendanceData.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" ||
      record.department.toLowerCase().includes(selectedDepartment.toLowerCase());
    return matchesSearch && matchesDepartment;
  });

  const handleDownloadExcel = () => {
    // Simulate Excel download
    toast({
      title: "Download Started",
      description: "Attendance report is being downloaded as Excel file.",
    });
  };

  const handleDownloadCSV = () => {
    // Create CSV content
    const headers = ["Roll No", "Name", "Department", "Semester", "Check In", "Check Out", "Status", "Duration"];
    const csvContent = [
      headers.join(","),
      ...filteredData.map(record => [
        record.rollNo,
        record.name,
        record.department,
        record.semester,
        record.checkIn,
        record.checkOut,
        record.status,
        record.duration
      ].join(","))
    ].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-report-${selectedDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "CSV Downloaded",
      description: "Attendance report has been downloaded as CSV file.",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Present":
        return <Badge className="bg-success text-success-foreground">Present</Badge>;
      case "Late":
        return <Badge className="bg-warning text-warning-foreground">Late</Badge>;
      case "Absent":
        return <Badge variant="destructive">Absent</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const stats = {
    present: filteredData.filter(r => r.status === "Present").length,
    late: filteredData.filter(r => r.status === "Late").length,
    absent: filteredData.filter(r => r.status === "Absent").length,
    total: filteredData.length
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Attendance Reports</h1>
          <p className="text-muted-foreground">View and download attendance data</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleDownloadExcel} className="nova-gradient">
            <FileText className="mr-2 h-4 w-4" />
            Download Excel
          </Button>
          <Button onClick={handleDownloadCSV} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download CSV
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="nova-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search Student</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Name or roll number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="computer">Computer Science</SelectItem>
                  <SelectItem value="electronics">Electronics & Communication</SelectItem>
                  <SelectItem value="information">Information Technology</SelectItem>
                  <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Quick Stats</Label>
              <div className="flex gap-2">
                <Badge className="bg-success text-success-foreground">{stats.present} Present</Badge>
                <Badge className="bg-warning text-warning-foreground">{stats.late} Late</Badge>
                <Badge variant="destructive">{stats.absent} Absent</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card className="nova-shadow">
        <CardHeader>
          <CardTitle>Attendance Records - {selectedDate}</CardTitle>
          <CardDescription>
            Showing {filteredData.length} of {attendanceData.length} students
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-semibold">Roll No</th>
                  <th className="text-left p-3 font-semibold">Name</th>
                  <th className="text-left p-3 font-semibold">Department</th>
                  <th className="text-left p-3 font-semibold">Check In</th>
                  <th className="text-left p-3 font-semibold">Check Out</th>
                  <th className="text-left p-3 font-semibold">Duration</th>
                  <th className="text-left p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((record, index) => (
                  <tr key={index} className="border-b hover:bg-muted/50 nova-transition">
                    <td className="p-3 font-mono">{record.rollNo}</td>
                    <td className="p-3 font-medium">{record.name}</td>
                    <td className="p-3 text-muted-foreground">{record.department}</td>
                    <td className="p-3">{record.checkIn}</td>
                    <td className="p-3">{record.checkOut}</td>
                    <td className="p-3">{record.duration}</td>
                    <td className="p-3">{getStatusBadge(record.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filteredData.map((record, index) => (
              <Card key={index} className="nova-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold">{record.name}</h3>
                      <p className="text-sm text-muted-foreground">{record.rollNo}</p>
                    </div>
                    {getStatusBadge(record.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Check In:</span>
                      <p className="font-medium">{record.checkIn}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Check Out:</span>
                      <p className="font-medium">{record.checkOut}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <p className="font-medium">{record.duration}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Department:</span>
                      <p className="font-medium">{record.department}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Records Found</h3>
              <p className="text-muted-foreground">
                No attendance records match your current filters.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendanceReport;