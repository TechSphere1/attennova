import { useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, ScanFace, UserCheck, AlertCircle, Play, Square } from "lucide-react";
import faceRecognitionIcon from "@/assets/face-recognition-icon.jpg";
import serverAddress from "@/lib/address";

const FaceRecognition = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastRecognition, setLastRecognition] = useState(null);
  const [stream, setStream] = useState(null);
  
  const [isRunning, setIsRunning] = useState(false);
  const ref = useRef(null);
  const pcref = useRef(null);

  // const recentScans = [
  //   {
  //     id: 1,
  //     name: "John Smith",
  //     rollNo: "CSE2021001",
  //     confidence: 98.5,
  //     timestamp: "2024-01-15 09:15:23",
  //     status: "success"
  //   },
  //   {
  //     id: 2,
  //     name: "Emily Davis",
  //     rollNo: "ECE2021002",
  //     confidence: 95.2,
  //     timestamp: "2024-01-15 09:12:45",
  //     status: "success"
  //   },
  //   {
  //     id: 3,
  //     name: "Unknown Person",
  //     rollNo: "N/A",
  //     confidence: 67.8,
  //     timestamp: "2024-01-15 09:08:12",
  //     status: "failed"
  //   },
  // ];

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate face recognition process
    // setTimeout(() => {
    //   setIsScanning(false);
    //   setLastRecognition({
    //     name: "Michael Brown",
    //     rollNo: "IT2021003",
    //     confidence: 96.7,
    //     timestamp: new Date().toISOString(),
    //     status: "success"
    //   });
    // }, 3000);
    videoStream();
  };

  const videoStream = async () => {
    pcref.current = new RTCPeerConnection({
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" },
          { urls: "stun:stun2.l.google.com:19302" }
        ]
      });

    //show local camera
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });

      // Display remote video
      pcref.current.ontrack = (event) => {
        if (ref.current) {
          ref.current.srcObject = event.streams[0];
        }
      };

      mediaStream.getTracks().forEach((track) => pcref.current.addTrack(track, mediaStream));
      setStream(mediaStream);

      // create offer
      const offer = await pcref.current.createOffer();
      await pcref.current.setLocalDescription(offer);

      // send to python backend
      const response = await fetch(`${serverAddress}recognition`, {
        method: 'POST',
        body: JSON.stringify({ sdp: offer.sdp, type: offer.type }),
        headers: { 'Content-Type': 'application/json' }
      });
      const answer = await response.json();
      await pcref.current.setRemoteDescription(answer);
    } catch {
      console.log("unable to open camera")
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop()); // stop local tracks
      setStream(null);
    }

    if (pcref.current) {
      pcref.current.close(); // close peer connection
      pcref.current = null;
    }

    if (ref.current) {
      ref.current.srcObject = null; // clear video element
    }
    setIsRunning(false);
    setIsScanning(false);

    // setCounter(0);
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Face Recognition System</h1>
        <p className="text-muted-foreground">Real-time face detection and student identification</p>
      </div>

      {/* Main Scanner Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Camera Interface */}
        <Card className="nova-shadow-strong">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Live Camera Feed
            </CardTitle>
            <CardDescription>Position face within the frame for recognition</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
              {/* Simulated Camera View */}
              {/* <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-64 h-48 border-2 border-dashed border-primary rounded-lg flex items-center justify-center"
                  style={{
                    backgroundImage: `url(${faceRecognitionIcon})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: isScanning ? 0.8 : 0.3
                  }}
                >
                  {!isScanning && (
                    <div className="text-center">
                      <ScanFace className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Position face here</p>
                    </div>
                  )}
                </div>
              </div> */}
              <video ref={ref} autoPlay playsInline></video>

              {/* Scanning Animation */}
              {isScanning && (
                <div className="absolute inset-0">
                  <div className="scanning-line"></div>
                </div>
              )}

              {/* Recognition Result Overlay */}
              {/* {lastRecognition && !isScanning && (
                <div className="absolute bottom-4 left-4 right-4">
                  <Card className="nova-glass">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-white">{lastRecognition.name}</p>
                          <p className="text-sm text-white/80">{lastRecognition.rollNo}</p>
                        </div>
                        <Badge className="bg-success text-success-foreground">
                          {lastRecognition.confidence}% Match
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )} */}
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-center gap-3 mt-4">
              <Button
                onClick={handleStartScan}
                disabled={isScanning}
                size="lg"
                className="nova-gradient"
              >
                {isScanning ? (
                  <>
                    <Square className="mr-2 h-5 w-5" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-5 w-5" />
                    Start Recognition
                  </>
                )}
              </Button>
              <Button onClick={stopCamera} variant="outline" size="lg">
                <Camera className="mr-2 h-5 w-5" />
                Stop Camera
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recognition Stats */}
        <div className="space-y-6">
          {/* Current Status */}
          <Card className="nova-shadow">
            <CardHeader>
              <CardTitle>Recognition Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span>System Status</span>
                <Badge className="bg-success text-success-foreground">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span>Camera Status</span>
                <Badge className="bg-success text-success-foreground">Connected</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span>Recognition Engine</span>
                <Badge className="bg-success text-success-foreground">Ready</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span>Trained Models</span>
                <Badge variant="outline">1,247 faces</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="nova-shadow">
            <CardHeader>
              <CardTitle>Today's Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Successful Scans</span>
                <span className="font-semibold">156</span>
              </div>
              <div className="flex justify-between">
                <span>Failed Attempts</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex justify-between">
                <span>Average Confidence</span>
                <span className="font-semibold">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span>Processing Time</span>
                <span className="font-semibold">1.2s avg</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Scans */}
      <Card className="nova-shadow">
        <CardHeader>
          <CardTitle>Recent Recognition Results</CardTitle>
          <CardDescription>Latest face recognition attempts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* {recentScans.map((scan) => (
              <div key={scan.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  {scan.status === 'success' ? (
                    <UserCheck className="h-5 w-5 text-success" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}
                  <div>
                    <p className="font-medium">{scan.name}</p>
                    <p className="text-sm text-muted-foreground">{scan.rollNo}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <Badge
                    variant={scan.status === 'success' ? 'default' : 'destructive'}
                    className={scan.status === 'success' ? 'bg-success text-success-foreground' : ''}
                  >
                    {scan.confidence}% confidence
                  </Badge>
                  <p className="text-xs text-muted-foreground">{scan.timestamp}</p>
                </div>
              </div>
            ))} */}
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default FaceRecognition;