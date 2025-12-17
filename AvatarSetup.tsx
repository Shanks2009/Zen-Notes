
import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';
import { Camera, ArrowRight, ZoomIn, ZoomOut, Move, Crop } from 'lucide-react';

interface AvatarSetupProps {
  tempUser: User;
  onComplete: (finalUser: User) => void;
}

export const AvatarSetup: React.FC<AvatarSetupProps> = ({ tempUser, onComplete }) => {
  const [imageSrc, setImageSrc] = useState<string | null>(tempUser.avatar);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(new Image());

  useEffect(() => {
    if(imageSrc) {
        imageRef.current.src = imageSrc;
        imageRef.current.onload = () => draw();
    }
  }, [imageSrc, scale, position]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High Resolution
    const size = 300; 
    canvas.width = size;
    canvas.height = size;

    ctx.clearRect(0, 0, size, size);
    
    // Background
    ctx.fillStyle = '#1a1a1d';
    ctx.fillRect(0,0,size,size);

    ctx.save();
    
    // Circle Clip
    ctx.beginPath();
    ctx.arc(size/2, size/2, size/2 - 5, 0, Math.PI * 2);
    ctx.clip();

    // Draw Image
    const img = imageRef.current;
    const imgWidth = img.width * scale;
    const imgHeight = img.height * scale;
    const centerX = (size - imgWidth) / 2 + position.x;
    const centerY = (size - imgHeight) / 2 + position.y;

    ctx.drawImage(img, centerX, centerY, imgWidth, imgHeight);
    
    // Grid Overlay for "Professional" feel
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(size/3, 0); ctx.lineTo(size/3, size);
    ctx.moveTo(size*2/3, 0); ctx.lineTo(size*2/3, size);
    ctx.moveTo(0, size/3); ctx.lineTo(size, size/3);
    ctx.moveTo(0, size*2/3); ctx.lineTo(size, size*2/3);
    ctx.stroke();

    ctx.restore();
    
    // Border Ring
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(size/2, size/2, size/2 - 2.5, 0, Math.PI * 2);
    ctx.stroke();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result as string);
        setScale(1);
        setPosition({ x: 0, y: 0 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
      if(isDragging) {
          setPosition({
              x: e.clientX - dragStart.x,
              y: e.clientY - dragStart.y
          });
      }
  };

  const handleComplete = () => {
      const canvas = canvasRef.current;
      if(canvas) {
          const finalAvatar = canvas.toDataURL('image/png');
          onComplete({ ...tempUser, avatar: finalAvatar });
      } else {
          onComplete(tempUser);
      }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f11] font-sans p-4">
      <div className="bg-[#1a1a1d] rounded-3xl shadow-2xl p-8 max-w-lg w-full text-center border border-gray-800 animate-in zoom-in duration-500">
        
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Profile Photo</h2>
            <p className="text-gray-400">Drag to position and pinch to zoom.</p>
        </div>

        {/* Canvas Area */}
        <div className="relative w-[300px] h-[300px] mx-auto mb-8 cursor-move touch-none">
             <canvas 
                ref={canvasRef}
                className="w-full h-full rounded-full shadow-2xl"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
                 <Move className="text-white drop-shadow-md w-12 h-12" />
             </div>
             
             <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-2 right-2 bg-[#a855f7] p-3 rounded-full text-white shadow-lg hover:bg-[#9333ea] transition-colors"
             >
                <Camera size={20} />
             </button>
             <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>

        {/* Controls */}
        <div className="space-y-6 max-w-xs mx-auto mb-8">
            <div className="flex items-center gap-4">
                <ZoomOut size={16} className="text-gray-500" />
                <input 
                    type="range" 
                    min="0.5" 
                    max="3" 
                    step="0.1" 
                    value={scale} 
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#a855f7]"
                />
                <ZoomIn size={16} className="text-gray-500" />
            </div>
        </div>

        <button 
             onClick={handleComplete}
             className="w-full bg-[#a855f7] hover:bg-[#9333ea] text-white py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all flex items-center justify-center gap-2"
        >
             Complete Setup <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};
