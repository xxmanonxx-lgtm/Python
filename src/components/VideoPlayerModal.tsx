import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Clock, 
  User, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { ClientVideo, ClientProfile } from '../types/client';

export interface VideoPlayerModalProps {
  video: ClientVideo | null;
  client?: ClientProfile;
  isOpen: boolean;
  onClose: () => void;
  onApplyStrategy?: () => void;
  onLaunchWorkbench?: () => void;
  onOpenTranslator?: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  client,
  isOpen,
  onClose,
  onApplyStrategy,
  onLaunchWorkbench,
  onOpenTranslator
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(12); // seconds simulated
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const safeClient = client || {
    id: 'jack',
    name: 'Jack Sterling',
    portfolioValue: 1250000
  };

  const safeDuration = video?.duration || '3:45';

  // Total duration in seconds (parsed from 'M:SS')
  const totalSeconds = (() => {
    const parts = safeDuration.split(':');
    return parseInt(parts[0] || '3', 10) * 60 + parseInt(parts[1] || '45', 10);
  })();

  // Timer simulation for playback
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= totalSeconds) {
          setIsPlaying(false);
          return totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying, totalSeconds]);

  // Animated wave / presentation canvas
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // Draw subtle background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Draw mathematical grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw dynamic multi-sine audio / quantitative wave
      const lines = [
        { color: 'rgba(59, 130, 246, 0.85)', speed: 0.04, amp: 28, freq: 0.02, offset: 0 },
        { color: 'rgba(16, 185, 129, 0.75)', speed: 0.03, amp: 22, freq: 0.025, offset: Math.PI / 3 },
        { color: 'rgba(245, 158, 11, 0.65)', speed: 0.05, amp: 18, freq: 0.015, offset: Math.PI / 2 },
        { color: 'rgba(139, 92, 246, 0.75)', speed: 0.025, amp: 25, freq: 0.018, offset: Math.PI }
      ];

      lines.forEach(l => {
        ctx.beginPath();
        ctx.strokeStyle = l.color;
        ctx.lineWidth = 2.5;
        for (let x = 0; x < w; x += 4) {
          const y = h / 2 + Math.sin(x * l.freq + frame * l.speed + l.offset) * (isPlaying ? l.amp : l.amp * 0.2);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Draw active client badge on video screen
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(20, 20, 240, 52, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`Client: ${safeClient.name}`, 36, 42);

      ctx.font = '11px sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`Portfolio: $${(safeClient.portfolioValue || 1250000).toLocaleString()} USD`, 36, 58);

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [isOpen, isPlaying, safeClient]);

  if (!isOpen || !video) return null;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn" id="video-player-modal">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-5xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header with "Go Back" Navigation */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              id="btn-video-modal-back"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Go Back</span>
            </button>
            
            <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                {video.category}
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">
                Personalized for <strong>{safeClient.name}</strong>
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            aria-label="Close"
            id="btn-video-modal-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Two Columns (Video Frame + Chapter/Key Insights) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Video Screen & Player Controls */}
          <div className="lg:col-span-7 bg-slate-950 p-4 sm:p-6 flex flex-col justify-between">
            
            {/* Simulated Live Video Player Viewport */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-900 border border-slate-800 shadow-inner flex items-center justify-center group">
              <canvas
                ref={canvasRef}
                width={640}
                height={360}
                className="w-full h-full object-cover block"
              />

              {/* Center Play/Pause Overlay */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 flex items-center justify-center bg-slate-950/20 hover:bg-slate-950/40 transition-all cursor-pointer"
                id="btn-toggle-video-play"
              >
                <div className="w-16 h-16 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-xl shadow-blue-600/30 transform group-hover:scale-110 transition-transform">
                  {isPlaying ? (
                    <Pause className="w-7 h-7" />
                  ) : (
                    <Play className="w-7 h-7 ml-1" />
                  )}
                </div>
              </button>

              {/* Bottom Video Progress & Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-3.5 space-y-2">
                
                {/* Scrubber Bar */}
                <div 
                  className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden cursor-pointer relative"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const pct = clickX / rect.width;
                    setProgress(Math.floor(pct * totalSeconds));
                  }}
                >
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${(progress / totalSeconds) * 100}%` }}
                  />
                </div>

                {/* Control Icons */}
                <div className="flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <span className="font-mono text-[11px] text-slate-300">
                      {formatTime(progress)} / {video.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono px-2 py-0.5 rounded">
                      HD 1080p
                    </span>
                    <button 
                      onClick={() => setProgress(0)}
                      className="p-1 hover:text-blue-400 transition-colors cursor-pointer" 
                      title="Restart"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Video Meta Info */}
            <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
              <h2 className="text-lg font-bold text-white tracking-tight">
                {video.title}
              </h2>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                {video.subtitle}
              </p>
              
              <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
                <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <User className="w-3.5 h-3.5 text-blue-400" />
                  <span>{video.speaker}</span>
                </div>
                <span>•</span>
                <span className="text-[11px] text-slate-400">{video.speakerTitle}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Chapters & Key Client Insights */}
          <div className="lg:col-span-5 bg-white p-6 flex flex-col justify-between space-y-6">
            
            <div className="space-y-5">
              
              {/* Executive Synopsis */}
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono">
                  Executive Briefing Synopsis
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  {video.synopsis}
                </p>
              </div>

              {/* Key Takeaways */}
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 font-mono flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>Key Quantitative Takeaways for {safeClient.name}</span>
                </h3>
                <div className="space-y-2">
                  {(video.keyTakeaways || []).map((takeaway, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-white border border-slate-200/80 rounded-xl p-2.5 shadow-2xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chapter Jumper */}
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Interactive Chapters</span>
                </h3>
                <div className="space-y-1.5">
                  {(video.chapters || []).map((ch, idx) => {
                    const [m, s] = ch.timestamp.split(':').map(Number);
                    const chSecs = (m || 0) * 60 + (s || 0);
                    const isActive = activeChapterIndex === idx;

                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setProgress(chSecs);
                          setActiveChapterIndex(idx);
                          setIsPlaying(true);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-start justify-between gap-2 border cursor-pointer ${
                          isActive 
                            ? 'bg-blue-50 border-blue-200 text-blue-900 font-semibold'
                            : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-blue-600">{ch.timestamp}</span>
                            <span>{ch.title}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 font-normal">{ch.description}</div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Actions for Client */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-3">
              {onApplyStrategy && (
                <button
                  onClick={() => {
                    onClose();
                    onApplyStrategy();
                  }}
                  className="w-full sm:flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="btn-apply-strategy-from-video"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Apply Strategy to Portfolio</span>
                </button>
              )}
              
              {onLaunchWorkbench && (
                <button
                  onClick={() => {
                    onClose();
                    onLaunchWorkbench();
                  }}
                  className="w-full sm:flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="btn-launch-workbench-from-video"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Open Optimizer Workbench</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="w-full sm:w-auto py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                id="btn-back-to-dashboard"
              >
                <span>Return to Hub</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
