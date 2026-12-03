/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { BackgroundStyle, ThemeMode } from '../types';

interface PlexusBackgroundProps {
  theme?: ThemeMode;
  backgroundStyle?: BackgroundStyle;
}

export default function PlexusBackground({ 
  theme = 'dark', 
  backgroundStyle = 'deep_space' 
}: PlexusBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const fov = 450;

    class Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      radius: number;
      color: string;

      constructor() {
        this.x = (Math.random() - 0.5) * width * 1.35;
        this.y = (Math.random() - 0.5) * height * 1.35;
        this.z = Math.random() * 550 + 80;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.vz = (Math.random() - 0.5) * 0.2;
        this.radius = Math.random() * 1.5 + 0.8;

        if (theme === 'light' || backgroundStyle === 'studio_light') {
          const lightColors = ['rgba(2, 132, 199, 0.35)', 'rgba(79, 70, 229, 0.3)', 'rgba(100, 116, 139, 0.28)'];
          this.color = lightColors[Math.floor(Math.random() * lightColors.length)];
        } else {
          const darkColors = ['rgba(56, 189, 248, 0.65)', 'rgba(129, 140, 248, 0.55)', 'rgba(148, 163, 184, 0.45)'];
          this.color = darkColors[Math.floor(Math.random() * darkColors.length)];
        }
      }

      update() {
        if (prefersReducedMotion) return;
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        if (this.x < -width) this.x = width;
        if (this.x > width) this.x = -width;
        if (this.y < -height) this.y = height;
        if (this.y > height) this.y = -height;
        if (this.z < 80) this.z = 550;
        if (this.z > 550) this.z = 80;
      }
    }

    const baseCount = backgroundStyle === 'minimal_grid' ? 24 : backgroundStyle === 'plexus_matrix' ? 68 : 44;
    const particleCount = Math.min(Math.floor((width * height) / 22000), baseCount);
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      targetMouseX = (e.clientX - width / 2) * 0.04;
      targetMouseY = (e.clientY - height / 2) * 0.04;
    };

    const handleMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const drawFrame = () => {
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const isLightCanvas = theme === 'light' || backgroundStyle === 'studio_light';

      if (isLightCanvas) {
        const lightGrad = ctx.createLinearGradient(0, 0, width, height);
        lightGrad.addColorStop(0, '#f8fafc');
        lightGrad.addColorStop(0.55, '#f1f5f9');
        lightGrad.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = lightGrad;
        ctx.fillRect(0, 0, width, height);
      } else {
        const bgGrad = ctx.createRadialGradient(
          width / 2 + mouseX,
          height * 0.35 + mouseY,
          20,
          width / 2,
          height / 2,
          Math.max(width, height) * 0.95
        );

        if (backgroundStyle === 'indigo_aurora') {
          bgGrad.addColorStop(0, '#0a1230');
          bgGrad.addColorStop(0.5, '#060a1c');
          bgGrad.addColorStop(1, '#03050d');
        } else if (backgroundStyle === 'cosmic_mesh') {
          bgGrad.addColorStop(0, '#0d0b24');
          bgGrad.addColorStop(0.5, '#060814');
          bgGrad.addColorStop(1, '#03040a');
        } else {
          bgGrad.addColorStop(0, '#091124');
          bgGrad.addColorStop(0.5, '#050812');
          bgGrad.addColorStop(1, '#03050b');
        }

        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle Architectural Dot Grid for minimal_grid style or clean studio feel
      if (backgroundStyle === 'minimal_grid') {
        const spacing = 48;
        ctx.fillStyle = isLightCanvas ? 'rgba(15, 23, 42, 0.06)' : 'rgba(148, 163, 184, 0.07)';
        for (let gx = 24; gx < width; gx += spacing) {
          for (let gy = 24; gy < height; gy += spacing) {
            ctx.fillRect(gx, gy, 1.5, 1.5);
          }
        }
      }

      // Project particles smoothly
      const screenPoints = particles.map((p) => {
        p.update();
        const scale = fov / (fov + p.z);
        return {
          x: width / 2 + (p.x + mouseX) * scale,
          y: height / 2 + (p.y + mouseY) * scale,
          scale,
          radius: p.radius,
          color: p.color
        };
      });

      // Draw restrained particle dots
      screenPoints.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, p.radius * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      // Draw soft connecting lines only in plexus_matrix or deep_space (subtle)
      if (backgroundStyle !== 'minimal_grid') {
        const maxDist = backgroundStyle === 'plexus_matrix' ? 125 : 95;
        ctx.lineWidth = 0.5;
        for (let i = 0; i < screenPoints.length; i++) {
          for (let j = i + 1; j < screenPoints.length; j++) {
            const dx = screenPoints[i].x - screenPoints[j].x;
            const dy = screenPoints[i].y - screenPoints[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * (isLightCanvas ? 0.12 : 0.11);
              ctx.strokeStyle = isLightCanvas
                ? `rgba(14, 165, 233, ${alpha})`
                : `rgba(56, 189, 248, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(screenPoints[i].x, screenPoints[i].y);
              ctx.lineTo(screenPoints[j].x, screenPoints[j].y);
              ctx.stroke();
            }
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (prefersReducedMotion) drawFrame();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme, backgroundStyle]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-20 pointer-events-none transition-opacity duration-500"
      id="ambient-plexus-bg"
    />
  );
}
