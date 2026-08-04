import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { sounds } from '../utils/audio';
import { Camera, RefreshCw, Upload, Sparkles, Check, Image as ImageIcon, Heart } from 'lucide-react';

interface CameraScreenProps {
  onPhotoCaptured: (dataUrl: string) => void;
}

export function CameraScreen({ onPhotoCaptured }: CameraScreenProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [isCapturing, setIsCapturing] = useState(false);

  // Start webcam stream safely
  useEffect(() => {
    let currentActiveStream: MediaStream | null = null;
    let isMounted = true;

    async function initCamera() {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (isMounted) {
          setCameraError('Camera access unavailable in this environment. You can upload a photo instead! 📸');
        }
        return;
      }

      try {
        setCameraError(null);
        const newStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode,
            width: { ideal: 720 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (!isMounted) {
          newStream.getTracks().forEach((track) => track.stop());
          return;
        }

        currentActiveStream = newStream;
        setStream(newStream);
        if (videoRef.current) {
          videoRef.current.srcObject = newStream;
        }
      } catch (err) {
        if (isMounted) {
          console.warn('Camera access error:', err);
          setCameraError('Camera access unavailable in this environment. You can upload a photo instead! 📸');
        }
      }
    }

    initCamera();

    return () => {
      isMounted = false;
      if (currentActiveStream) {
        currentActiveStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  // Flip camera mode
  const toggleFacingMode = () => {
    sounds.playClick();
    const nextMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(nextMode);
  };

  // Capture snapshot from live video stream
  const capturePhoto = () => {
    sounds.playSmooch();
    setIsCapturing(true);

    setTimeout(() => {
      if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        if (ctx) {
          const size = Math.min(video.videoWidth || 640, video.videoHeight || 640);
          canvas.width = size;
          canvas.height = size;

          // Draw centered square crop from video
          const startX = ((video.videoWidth || size) - size) / 2;
          const startY = ((video.videoHeight || size) - size) / 2;

          // Mirror if front camera
          if (facingMode === 'user') {
            ctx.translate(size, 0);
            ctx.scale(-1, 1);
          }

          ctx.drawImage(video, startX, startY, size, size, 0, 0, size, size);

          const dataUrl = canvas.toDataURL('image/png');
          setCapturedPhoto(dataUrl);
        }
      }
      setIsCapturing(false);
    }, 150);
  };

  // Handle manual photo upload
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      sounds.playClick();
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCapturedPhoto(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const confirmPhoto = () => {
    if (capturedPhoto) {
      sounds.playSuccess();
      onPhotoCaptured(capturedPhoto);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 py-4 max-w-md mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-white/85 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-rose-200/80 text-center relative overflow-hidden"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold mb-3">
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
          <span>Step 2: Pose for Rahat</span>
        </div>

        <h2 className="text-xl font-bold text-rose-950 font-serif mb-1">
          {capturedPhoto ? "Looking Gorgeous! ✨" : "Okay, now I need to confirm it's really you 🤨💗"}
        </h2>
        <p className="text-xs text-rose-700/80 mb-4 max-w-xs mx-auto">
          {capturedPhoto
            ? "Ready to turn this into a sweet kissing sticker?!"
            : "Center your pretty face inside the guide ring below and hit the camera button!"}
        </p>

        {/* Camera / Preview Container */}
        <div className="relative w-72 h-72 mx-auto rounded-full overflow-hidden shadow-inner border-4 border-rose-300 bg-rose-50 mb-4 flex items-center justify-center">
          {capturedPhoto ? (
            <img
              src={capturedPhoto}
              alt="Captured Selfie"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          ) : cameraError ? (
            <div className="p-4 text-center">
              <ImageIcon className="w-12 h-12 text-rose-400 mx-auto mb-2 opacity-60" />
              <p className="text-xs text-rose-800 font-medium mb-3">{cameraError}</p>
              <label
                htmlFor="upload-photo-fallback"
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500 text-white rounded-full text-xs font-bold cursor-pointer hover:bg-rose-600 transition-colors shadow-xs"
              >
                <Upload className="w-3.5 h-3.5" /> Choose from Photos
              </label>
              <input
                type="file"
                id="upload-photo-fallback"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Video Element */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
              />

              {/* Circular Overlay Face Target Guide */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-white/80 pointer-events-none flex flex-col items-center justify-between p-6">
                <div className="bg-rose-950/40 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm mt-2">
                  ✨ Center Face Here ✨
                </div>
                <div className="text-white/90 text-[10px] font-bold tracking-wider mb-2 uppercase drop-shadow-sm">
                  Smile for Rahat 💕
                </div>
              </div>

              {/* Shutter flash animation */}
              {isCapturing && (
                <div className="absolute inset-0 bg-white animate-pulse" />
              )}
            </div>
          )}
        </div>

        {/* Hidden Canvas for Canvas export */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Controls */}
        {capturedPhoto ? (
          <div className="flex items-center justify-center gap-3 mt-2">
            <button
              onClick={() => {
                sounds.playClick();
                setCapturedPhoto(null);
              }}
              id="btn-retake-photo"
              className="px-4 py-2.5 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Selfie</span>
            </button>

            <button
              onClick={confirmPhoto}
              id="btn-confirm-photo"
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-98"
            >
              <span>Create Sticker!</span>
              <Check className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-4">
              {/* Flip camera */}
              <button
                onClick={toggleFacingMode}
                id="btn-flip-camera"
                className="p-3 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 transition-colors shadow-xs"
                title="Flip Camera"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              {/* Shutter Button */}
              <button
                onClick={capturePhoto}
                id="btn-capture-photo"
                disabled={!!cameraError}
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-rose-400 text-white p-1 shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center border-4 border-white disabled:opacity-50 cursor-pointer"
                title="Snap Photo!"
              >
                <div className="w-full h-full rounded-full border-2 border-white/60 flex items-center justify-center">
                  <Camera className="w-6 h-6 fill-white text-rose-500" />
                </div>
              </button>

              {/* Upload fallback button */}
              <label
                htmlFor="upload-photo-btn"
                id="label-upload-photo"
                className="p-3 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 transition-colors shadow-xs cursor-pointer"
                title="Upload Photo from gallery"
              >
                <Upload className="w-4 h-4" />
              </label>
              <input
                type="file"
                id="upload-photo-btn"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            <p className="text-[11px] text-rose-500 font-medium">
              Or upload a photo from gallery using the button on right 💖
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
