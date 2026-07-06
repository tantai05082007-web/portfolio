import React, { useEffect, useRef } from 'react';

export const InteractiveDots: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, rawX: -1000, rawY: -1000, radius: 160 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseOnScreen = false;

    // Color palette matching the portfolio branding gradient
    const colors = [
      'rgba(59, 130, 246, 0.5)',  // Blue
      'rgba(168, 85, 247, 0.5)', // Purple
      'rgba(236, 72, 153, 0.5)',  // Pink
      'rgba(245, 158, 11, 0.5)',   // Amber
      'rgba(6, 182, 212, 0.5)',   // Cyan
    ];

    class Particle {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      baseSize: number;
      color: string;
      alpha: number;
      baseAlpha: number;
      bobSpeed: number;
      bobRange: number;
      phaseOffset: number;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        // Default size representing clean small dots
        this.baseSize = Math.random() * 1.5 + 0.8;
        this.size = this.baseSize;
        this.color = color;
        // Subtle base opacity
        this.baseAlpha = Math.random() * 0.35 + 0.2;
        this.alpha = 0; // Start invisible
        this.bobSpeed = Math.random() * 0.001 + 0.001; // speed in rad per ms
        this.bobRange = Math.random() * 3 + 3; // 3 to 6px bobbing range
        this.phaseOffset = Math.random() * Math.PI * 2;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        // Safely swap the alpha channel of the color string
        ctx.fillStyle = this.color.replace(/[\d\.]+\)$/, `${this.alpha.toFixed(2)})`);
        ctx.fill();
      }

      update() {
        // Distance check between mouse and the base coordinate
        const dx = this.baseX - mouseRef.current.x;
        const dy = this.baseY - mouseRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const maxDistance = mouseRef.current.radius;
        let targetX = this.baseX;
        let targetY = this.baseY;
        let targetSize = this.baseSize;
        let targetAlpha = 0; // Default invisible

        if (mouseOnScreen && distance < maxDistance) {
          // Calculate 3D dome lens bulge factor (1 at center, 0 at boundary edge)
          const ratio = distance / maxDistance;
          const bulge = Math.cos(ratio * Math.PI / 2); // Cosine curve for spherical dome shape
          
          // Push dots outwards relative to the cursor to simulate 3D sphere curvature
          const maxShift = 24; // Maximum pixels to shift outwards
          const shiftAmount = bulge * maxShift;
          
          // Gentle bobbing calculation
          const time = performance.now();
          const bobX = Math.sin(time * this.bobSpeed + this.phaseOffset) * this.bobRange;
          const bobY = Math.cos(time * this.bobSpeed + this.phaseOffset) * this.bobRange;

          if (distance > 0) {
            targetX = this.baseX + bobX + (dx / distance) * shiftAmount;
            targetY = this.baseY + bobY + (dy / distance) * shiftAmount;
          } else {
            targetX = this.baseX + bobX;
            targetY = this.baseY + bobY;
          }
          
          // Scale size up (simulating 3D Z-axis translation towards the camera)
          targetSize = this.baseSize * (1 + 2.5 * bulge);
          // Opacity follows bulge curves for maximum aesthetic glow
          targetAlpha = Math.min(1.0, bulge);
        } else {
          // When mouse is off screen or too far, return to original base position (without bobbing)
          // and fade out completely.
          targetX = this.baseX;
          targetY = this.baseY;
          targetSize = this.baseSize;
          targetAlpha = 0;
        }

        // Smooth interpolation for fluid liquid-like movement and scaling
        this.x += (targetX - this.x) * 0.15;
        this.y += (targetY - this.y) * 0.15;
        this.size += (targetSize - this.size) * 0.15;
        this.alpha += (targetAlpha - this.alpha) * 0.15;
      }
    }

    let particles: Particle[] = [];

    const init = () => {
      particles = [];
      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.max(width, height) * 0.9;
      const spacing = 32; // Distance between concentric rings

      for (let r = 80; r < maxRadius; r += spacing) {
        // Rings circumferences = 2 * PI * r
        // Spacing on ring: ~36px between dots
        const dotsOnRing = Math.floor((2 * Math.PI * r) / 36);
        for (let i = 0; i < dotsOnRing; i++) {
          const angle = (i * 2 * Math.PI) / dotsOnRing;
          
          // Concentric circular position
          const x = centerX + r * Math.cos(angle);
          const y = centerY + r * Math.sin(angle);
          
          // Subtle offset to make it look organic
          const offsetX = (Math.random() - 0.5) * 6;
          const offsetY = (Math.random() - 0.5) * 6;

          // Rainbow wheel color distribution mapping angle [-PI, PI] to color index
          const colorIndex = Math.floor(((angle + Math.PI) / (2 * Math.PI)) * colors.length) % colors.length;
          const color = colors[colorIndex];

          particles.push(new Particle(x + offsetX, y + offsetY, color));
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate active mouse coordinates to eliminate browser event jitter
      if (mouseOnScreen) {
        if (mouseRef.current.x === -1000) {
          mouseRef.current.x = mouseRef.current.rawX;
          mouseRef.current.y = mouseRef.current.rawY;
        } else {
          mouseRef.current.x += (mouseRef.current.rawX - mouseRef.current.x) * 0.2;
          mouseRef.current.y += (mouseRef.current.rawY - mouseRef.current.y) * 0.2;
        }
      } else {
        mouseRef.current.x = -1000;
        mouseRef.current.y = -1000;
        mouseRef.current.rawX = -1000;
        mouseRef.current.rawY = -1000;
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleMouseMove = (event: MouseEvent) => {
      mouseOnScreen = true;
      mouseRef.current.rawX = event.clientX;
      mouseRef.current.rawY = event.clientY;
    };

    const handleMouseLeave = () => {
      mouseOnScreen = false;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        mouseOnScreen = true;
        mouseRef.current.rawX = event.touches[0].clientX;
        mouseRef.current.rawY = event.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      mouseOnScreen = false;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
