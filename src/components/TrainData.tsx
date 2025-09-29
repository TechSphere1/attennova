import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, ScanFace, UserCheck, AlertCircle, Play, Square } from "lucide-react";
import faceRecognitionIcon from "@/assets/face-recognition-icon.jpg";
import { useRef } from 'react';
import serverAddress from "@/lib/address";

const TrainData = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastRecognition, setLastRecognition] = useState(null);
  const [stream, setStream] = useState(null);
  const [counter, setCounter] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [studentInfo, setStudentInfo] = useState({ name: "", roll: 0 });
  const ref = useRef(null);
  const pcref = useRef(null);

  const inputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setStudentInfo((prev) => ({
      ...prev,
      [name]: name === "roll" ? Number(value) : value, // convert roll to number
    }));
  };

  const videoStream = async () => {
    pcref.current = new RTCPeerConnection(
      {
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" },
          { urls: "stun:stun2.l.google.com:19302" }
        ]
      }
    );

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
      const response = await fetch(`${serverAddress}offer`, {
        method: 'POST',
        body: JSON.stringify({ sdp: offer.sdp, type: offer.type, studentInfo: studentInfo }),
        headers: { 'Content-Type': 'application/json' }
      });
      const answer = await response.json();
      await pcref.current.setRemoteDescription(answer);
    } catch {
      console.log("unable to open camera")
    }
  }

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate face recognition process
    setTimeout(() => {
      setIsScanning(false);
    }, 3000);
    videoStream();
    setCounter(0);        // reset counter
    setIsRunning(true);
  };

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
    setCounter(0);
  }

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && counter < 50) {
      interval = setInterval(() => {
        setCounter(prev => prev + 1);
      }, 1000);
    }

    // Stop automatically after 50 sec
    if (counter >= 50) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, counter]);

  const traindatafn = async () => {
    fetch(`${serverAddress}traindata`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "traindata" })
    });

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
              {counter > 0 && (
                <Badge className="bg-secondary text-secondary-foreground ml-2 ">
                  {counter}
                </Badge>
              )}
            </CardTitle>
            <CardDescription>Position face within the frame for recognition</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
              <video ref={ref} autoPlay playsInline></video>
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
            <div className="flex flex-col md:flex-row justify-center items-center gap-3 mt-4">
              <label htmlFor="name" className="font-medium">Name:
                <input type="text" id="name" placeholder="Enter student name" className="p-2 ml-1 font-medium" value={studentInfo.name} name="name" onChange={inputHandler} />
              </label>
              <label htmlFor="roll" className="font-medium">Roll:
                <input type="text" id="roll" placeholder="Enter student roll" className="p-2 ml-1 font-medium" value={studentInfo.roll} name="roll" onChange={inputHandler} />
              </label>
            </div>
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
              <Button variant="outline" size="lg" onClick={traindatafn}>
                <Camera className="mr-2 h-5 w-5" />
                Train data
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>

    </div>
  );
};

export default TrainData;