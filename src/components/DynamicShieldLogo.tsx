import React, { useEffect, useRef } from 'react';

interface DynamicShieldLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
  theme?: 'light' | 'dark';
}

export const DynamicShieldLogo: React.FC<DynamicShieldLogoProps> = ({ 
  size = 'md',
  className = '',
  theme = 'light'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dimensions = {
    sm: { w: 40, h: 40, r: 16 },
    md: { w: 56, h: 56, r: 24 },
    lg: { w: 84, h: 84, r: 36 },
    hero: { w: 160, h: 160, r: 70 }
  }[size];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;
    let pulse = 0;

    const assets = [
      { ticker: 'SPY', color: '#0f172a', angleOffset: 0, radiusMul: 1.0 }, // Deep Slate / Midnight (Equities)
      { ticker: 'TLT', color: '#1e3a8a', angleOffset: Math.PI * 0.5, radiusMul: 0.85 }, // Deep Navy Blue (Duration)
      { ticker: 'GLD', color: '#b45309', angleOffset: Math.PI, radiusMul: 0.95 }, // Deep Amber / Burnished Gold (Real Assets)
      { ticker: 'DBMF', color: '#047857', angleOffset: Math.PI * 1.5, radiusMul: 0.75 } // Deep Forest Emerald (Crisis Alpha)
    ];

    const render = () => {
      angle += 0.015;
      pulse = Math.sin(angle * 2) * 0.15 + 1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const baseR = dimensions.r;

      // 1. Outer Orbital Ring
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.95, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.lineWidth = size === 'hero' ? 2 : 1;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();

      // 2. Rotating Gyro Ellipse 1 (Frontier Curvature - Dark Navy)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 0.8);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseR * 0.9, baseR * 0.45, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.6)';
      ctx.lineWidth = size === 'hero' ? 2 : 1.2;
      ctx.stroke();
      ctx.restore();

      // 3. Rotating Gyro Ellipse 2 (Risk Vector - Deep Burnished Gold)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-angle * 1.1 + Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseR * 0.85, baseR * 0.4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(180, 83, 9, 0.65)';
      ctx.lineWidth = size === 'hero' ? 1.8 : 1;
      ctx.stroke();
      ctx.restore();

      // 4. Central Shield Polygon Core
      ctx.save();
      ctx.translate(cx, cy);
      const shieldR = baseR * 0.36 * pulse;
      ctx.beginPath();
      ctx.moveTo(0, -shieldR * 1.1);
      ctx.lineTo(shieldR * 0.9, -shieldR * 0.3);
      ctx.lineTo(shieldR * 0.7, shieldR * 0.9);
      ctx.lineTo(0, shieldR * 1.2);
      ctx.lineTo(-shieldR * 0.7, shieldR * 0.9);
      ctx.lineTo(-shieldR * 0.9, -shieldR * 0.3);
      ctx.closePath();
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = size === 'hero' ? 2.5 : 1.5;
      ctx.stroke();
      ctx.restore();

      // 5. Orbital Asset Nodes
      assets.forEach((asset, idx) => {
        const nodeAngle = angle * (idx % 2 === 0 ? 1 : -1) + asset.angleOffset;
        const currentR = baseR * 0.85 * asset.radiusMul;
        const x = cx + Math.cos(nodeAngle) * currentR;
        const y = cy + Math.sin(nodeAngle) * currentR;

        // Connector line to center
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = theme === 'light' ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node circle
        ctx.beginPath();
        ctx.arc(x, y, size === 'hero' ? 6 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = asset.color;
        ctx.fill();
        ctx.strokeStyle = theme === 'light' ? '#ffffff' : '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Node label if hero
        if (size === 'hero') {
          ctx.font = 'bold 10px sans-serif';
          ctx.fillStyle = theme === 'light' ? '#1e293b' : '#e2e8f0';
          ctx.textAlign = 'center';
          ctx.fillText(asset.ticker, x, y - 9);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [size, dimensions, theme]);

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} id="dynamic-shield-logo">
      <canvas
        ref={canvasRef}
        width={dimensions.w}
        height={dimensions.h}
        className="block"
      />
    </div>
  );
};
