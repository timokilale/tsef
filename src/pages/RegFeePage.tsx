import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './FlowingAwards.css';

const RegFeePage: React.FC = () => {
  const navigate = useNavigate();
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Custom cursor effect with smoother animation and ripples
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

      setTimeout(() => {
        ripple.remove();
      }, 800);
    };

    const createTrail = (x: number, y: number) => {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = (x - 4) + 'px';
      trail.style.top = (y - 4) + 'px';
      document.body.appendChild(trail);
      
      trailElements.push(trail);
      
      setTimeout(() => {
        trail.style.animation = 'trailFade 0.5s ease-out forwards';
        setTimeout(() => {
          trail.remove();
          const index = trailElements.indexOf(trail);
          if (index > -1) trailElements.splice(index, 1);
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
      
      if (Math.random() > 0.7) {
        createTrail(mouseX, mouseY);
      }
    };

    const handleClick = (e: MouseEvent) => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          createRipple(e.clientX, e.clientY);
        }, i * 100);
      }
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
    document.addEventListener('click', handleClick);
    animateCursor();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      trailElements.forEach(trail => trail.remove());
    };
  }, []);

  // Scroll progress and header effects
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      if (progressBarRef.current) {
        progressBarRef.current.style.width = scrollPercent + '%';
      }

      if (headerRef.current) {
        if (scrollTop > 100) {
          headerRef.current.classList.add('header-scrolled');
        } else {
          headerRef.current.classList.remove('header-scrolled');
        }
      }
    };

    let ticking = false;
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    const handleScroll = () => {
      requestTick();
      ticking = false;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('section-card')) {
            const delay = parseInt((entry.target as HTMLElement).dataset.delay || '0');
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
          } else if (entry.target.classList.contains('reveal-text')) {
            entry.target.classList.add('visible');
          }
        }
      });
    }, observerOptions);

    setTimeout(() => {
      document.querySelectorAll('.section-card, .reveal-text').forEach(el => {
        observer.observe(el);
      });
    }, 100);

    return () => observer.disconnect();
  }, []);

  // Parallax effect for floating orbs
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const orbs = document.querySelectorAll('.floating-orb');
      
      orbs.forEach((orb, index) => {
        const rate = scrolled * -0.5 * (index + 1);
        (orb as HTMLElement).style.transform = `translateY(${rate}px) rotate(${scrolled * 0.1}deg)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Floating particles effect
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
      
      const animation = particle.animate([
        { transform: 'translateY(0px) rotate(0deg)', opacity: '0' },
        { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: '1' },
        { transform: `translateY(-${window.innerHeight + 200}px) rotate(720deg)`, opacity: '0' }
      ], {
        duration: Math.random() * 15000 + 10000,
        easing: 'linear'
      });
      
      animation.addEventListener('finish', () => {
        particle.remove();
      });
    };

    const interval = setInterval(createFloatingParticle, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCursorEnter = () => {
    if (cursorRef.current) {
      cursorRef.current.classList.add('cursor-grow');
    }
  };

  const handleCursorLeave = () => {
    if (cursorRef.current) {
      cursorRef.current.classList.remove('cursor-grow');
    }
  };
  return (
    <>
      <div 
        className="custom-cursor" 
        ref={cursorRef}
      />
      <div className="flowing-bg" />
      <div className="scroll-progress">
        <div className="scroll-progress-bar" ref={progressBarRef} />
      </div>

      {/* Floating Elements */}
      <div className="floating-orb" />
      <div className="floating-orb" />
      <div className="floating-orb" />

      {/* Header */}
      <header className="header" ref={headerRef}>
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="logo">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="url(#gradient1)"/>
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor:'#FCD34D'}}/>
                      <stop offset="100%" style={{stopColor:'#F59E0B'}}/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h1 className="title text-2xl font-bold">MJASIRIAMALI JASIRI AWARDS</h1>
            </div>
            <div className="flex items-center gap-2 bg-gray-800/50 backdrop-blur-md rounded-full px-4 py-2 border border-yellow-500/20">
              <span className="text-yellow-400 font-medium">EN</span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-400">SW</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="main-title reveal-text">Registration Fee Information</h1>
            <p className="main-subtitle reveal-text">Choose the category that best fits your profile to begin your entrepreneurial awards journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Individual Card */}
            <div className="section-card" data-delay="100" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
              <div className="card-header">
                <div className="section-title">
                  <div className="section-icon">
                    <span className="material-symbols-outlined" style={{fontSize: '18px'}}>person</span>
                  </div>
                  Individual Entrepreneur
                </div>
              </div>
              <div className="p-8">
                <div className="info-item mb-6">
                  <div className="info-label">Registration Fee</div>
                  <div className="text-4xl font-bold" style={{ color: 'var(--primary)' }}>
                    $50 <span className="text-base font-normal" style={{ color: 'var(--text-muted)' }}>/ entry</span>
                  </div>
                </div>
                
                <div className="info-item mb-6">
                  <div className="info-label">What's Included</div>
                  <ul className="mt-4 space-y-3" style={{ color: 'var(--text-secondary)' }}>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Single entry submission</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Access to nominee portal</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Invitation to awards gala</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Digital certificate of participation</span>
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => navigate('/register/personal')} 
                  className="btn-primary w-full"
                  onMouseEnter={handleCursorEnter} 
                  onMouseLeave={handleCursorLeave}
                >
                  Choose Individual Plan
                </button>
              </div>
            </div>

            {/* Organization Card */}
            <div className="section-card" data-delay="200" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
              <div className="card-header">
                <div className="section-title">
                  <div className="section-icon">
                    <span className="material-symbols-outlined" style={{fontSize: '18px'}}>business</span>
                  </div>
                  Organization/Company
                </div>
              </div>
              <div className="p-8">
                <div className="info-item mb-6">
                  <div className="info-label">Registration Fee</div>
                  <div className="text-4xl font-bold" style={{ color: 'var(--primary)' }}>
                    $150 <span className="text-base font-normal" style={{ color: 'var(--text-muted)' }}>/ entry</span>
                  </div>
                </div>
                
                <div className="info-item mb-6">
                  <div className="info-label">What's Included</div>
                  <ul className="mt-4 space-y-3" style={{ color: 'var(--text-secondary)' }}>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Multiple entry submissions</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Priority review process</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>VIP gala table reservation</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Marketing exposure package</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                      <span>Networking opportunities</span>
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={() => navigate('/register/personal')} 
                  className="btn-primary w-full"
                  onMouseEnter={handleCursorEnter} 
                  onMouseLeave={handleCursorLeave}
                >
                  Choose Organization Plan
                </button>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="section-card" data-delay="300" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--primary)' }}>Payment Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <div className="info-label">Bank Name</div>
                    <div className="info-value">CRDB Bank Tanzania</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Account Name</div>
                    <div className="info-value">TSEF Awards Foundation</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Account Number</div>
                    <div className="info-value">0150-123456-00</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Swift Code</div>
                    <div className="info-value">CORUTZTZ</div>
                  </div>
                </div>
                <p className="mt-6 text-sm" style={{ color: 'var(--text-muted)' }}>
                  Please keep your payment receipt as you'll need to upload it during the registration process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container mx-auto px-6">
          <div className="flex justify-center mb-8">
            <div className="logo">
              <svg width="64" height="64" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="url(#gradient2)"/>
                <defs>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor:'#FCD34D'}}/>
                    <stop offset="50%" style={{stopColor:'#F59E0B'}}/>
                    <stop offset="100%" style={{stopColor:'#10B981'}}/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">Tanzania Small Scale Entrepreneurs Foundation (TSEF)</h3>
          <p className="text-gray-400 mb-2">P.O. Box 12345, Dar es Salaam, Tanzania</p>
          <p className="text-gray-400 mb-2">info@tsef.or.tz | +255 123 456 789</p>
          <p className="text-xs text-gray-500 mt-8">© 2024 TSEF. All rights reserved. Empowering Tanzanian Entrepreneurs.</p>
        </div>
      </footer>
    </>
  );
};

export default RegFeePage;