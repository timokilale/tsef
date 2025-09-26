import React, { useEffect, useRef } from 'react';
import '../FlowingAwards.css';
import StandardHeader from './StandardHeader';

export type SharedLayoutProps = {
  headerTitle?: string;
  children: React.ReactNode;
  showLangToggle?: boolean;
};

const SharedLayout: React.FC<SharedLayoutProps> = ({ headerTitle, children, showLangToggle = true }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Custom cursor effects (ripple + trail + smooth follow)
  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let lastRippleTime = 0;
    const trailElements: HTMLElement[] = [];

    const createRipple = (x: number, y: number) => {
      const ripple = document.createElement('div');
      ripple.className = 'cursor-ripple';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    };

    const createTrail = (x: number, y: number) => {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = x - 4 + 'px';
      trail.style.top = y - 4 + 'px';
      document.body.appendChild(trail);
      trailElements.push(trail);
      setTimeout(() => {
        trail.style.animation = 'trailFade 0.5s ease-out forwards';
        setTimeout(() => {
          trail.remove();
          const i = trailElements.indexOf(trail);
          if (i > -1) trailElements.splice(i, 1);
        }, 500);
      }, 100);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const now = Date.now();
      if (now - lastRippleTime > 200) {
        createRipple(mouseX, mouseY);
        lastRippleTime = now;
      }
      if (Math.random() > 0.7) createTrail(mouseX, mouseY);
    };

    const animateCursor = () => {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      cursorX += dx * 0.2;
      cursorY += dy * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      }
      requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', handleMouseMove);
    animateCursor();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      trailElements.forEach(t => t.remove());
    };
  }, []);

  // Scroll progress + header blur intensification
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressBarRef.current) progressBarRef.current.style.width = pct + '%';
      if (headerRef.current) {
        if (scrollTop > 100) headerRef.current.classList.add('header-scrolled');
        else headerRef.current.classList.remove('header-scrolled');
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    updateScrollProgress();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection Observer to reveal elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('section-card')) {
              const delay = parseInt((entry.target as HTMLElement).dataset.delay || '0');
              setTimeout(() => entry.target.classList.add('visible'), delay);
            } else if (entry.target.classList.contains('reveal-text')) {
              entry.target.classList.add('visible');
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const timeout = setTimeout(() => {
      document.querySelectorAll('.section-card, .reveal-text').forEach(el => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  // Parallax for floating orbs
  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.pageYOffset;
      const orbs = document.querySelectorAll('.floating-orb');
      orbs.forEach((orb, index) => {
        const rate = scrolled * -0.5 * (index + 1);
        (orb as HTMLElement).style.transform = `translateY(${rate}px) rotate(${scrolled * 0.1}deg)`;
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Floating background particles
  useEffect(() => {
    const createFloatingParticle = () => {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.width = Math.random() * 4 + 1 + 'px';
      particle.style.height = particle.style.width;
      particle.style.background = `rgba(245, 158, 11, ${Math.random() * 0.3 + 0.1})`;
      particle.style.borderRadius = '50%';
      particle.style.left = Math.random() * window.innerWidth + 'px';
      particle.style.top = window.innerHeight + 10 + 'px';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '1';
      document.body.appendChild(particle);
      const animation = particle.animate(
        [
          { transform: 'translateY(0px) rotate(0deg)', opacity: '0' },
          { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: '1' },
          { transform: `translateY(-${window.innerHeight + 200}px) rotate(720deg)`, opacity: '0' }
        ],
        { duration: Math.random() * 15000 + 10000, easing: 'linear' }
      );
      animation.addEventListener('finish', () => particle.remove());
    };

    const interval = setInterval(createFloatingParticle, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Cursor and background */}
      <div className="custom-cursor" ref={cursorRef} />
      <div className="flowing-bg" />

      {/* Floating orbs */}
      <div className="floating-orb" />
      <div className="floating-orb" />
      <div className="floating-orb" />

      {/* Scroll progress bar */}
      <div className="scroll-progress">
        <div className="scroll-progress-bar" ref={progressBarRef} />
      </div>

      {/* Header */}
      <StandardHeader ref={headerRef as any} title={headerTitle} showLangToggle={showLangToggle} />

      {/* Content */}
      {children}
    </>
  );
};

export default SharedLayout;
