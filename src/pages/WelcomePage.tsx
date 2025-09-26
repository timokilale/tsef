import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../contexts/TranslationContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './FlowingAwards.css';

const WelcomePage: React.FC = () => {
  const { t } = useTranslation();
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
      trailElements.forEach(trail => trail.remove());
    };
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
      <Header headerRef={headerRef} handleCursorEnter={handleCursorEnter} handleCursorLeave={handleCursorLeave} />

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16 min-h-screen flex items-center justify-center">
        <div className="max-w-6xl mx-auto text-center">
          <div className="space-y-16">
            <div className="space-y-12">
              {/* Main Title Section */}
              <div className="space-y-6">
                <h1 className="main-title reveal-text text-4xl md:text-5xl lg:text-6xl font-extrabold">
                  {t('welcomePage.mainTitle')}
                </h1>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold reveal-text" style={{ color: 'var(--primary)' }}>
                  {t('welcomePage.subtitle')}
                </h2>
              </div>

              {/* Welcome Section */}
              <div className="space-y-8 max-w-5xl mx-auto">
                <div className="text-center space-y-4">
                  <h3 className="text-xl md:text-2xl font-semibold reveal-text" style={{ color: 'var(--text-primary)' }}>
                    {t('welcomePage.welcomeTitle')}
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed reveal-text" style={{ color: 'var(--text-muted)' }}>
                    {t('welcomePage.welcomeSubtitle')}
                  </p>
                </div>

                {/* Key Information Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                  <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-sm border border-yellow-500/20 rounded-2xl p-6 reveal-text">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-black text-lg">emoji_events</span>
                      </div>
                      <h4 className="text-lg font-semibold" style={{ color: 'var(--primary-light)' }}>{t('welcomePage.aboutTitle')}</h4>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {t('welcomePage.aboutDescription')}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6 reveal-text">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-black text-lg">how_to_reg</span>
                      </div>
                      <h4 className="text-lg font-semibold" style={{ color: 'var(--accent)' }}>{t('welcomePage.participateTitle')}</h4>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {t('welcomePage.participateDescription')}
                    </p>
                  </div>
                </div>

                {/* Call to Action Highlight 
                <div className="text-center mt-8 p-6 bg-gradient-to-r from-yellow-500/5 to-green-500/5 rounded-2xl border border-yellow-500/10 reveal-text">
                  <p className="text-base md:text-lg font-medium" style={{ color: 'var(--text-secondary)' }}>
                    Ready to showcase your entrepreneurial journey and compete for prestigious recognition?
                  </p>
                  <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
                    Begin your registration process below
                  </p>
                </div>*/}
              </div>
            </div>

            {/*<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="section-card" data-delay="100" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="card-header">
                  <div className="section-title">
                    <div className="section-icon">
                      <span className="material-symbols-outlined" style={{fontSize: '18px'}}>contact_support</span>
                    </div>
                    Contact Information
                  </div>
                </div>
                <div className="p-8">
                  <div className="info-grid">
                    <div className="info-item">
                      <div className="info-label">Phone</div>
                      <div className="info-value">+255 655 991 166</div>
                      <div className="info-value">+255 768 991 166</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Email</div>
                      <div className="info-value">tseftz2021@gmail.com</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Office Hours</div>
                      <div className="info-value">Mon - Fri: 8:00 AM - 5:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-card" data-delay="200" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="card-header">
                  <div className="section-title">
                    <div className="section-icon">
                      <span className="material-symbols-outlined" style={{fontSize: '18px'}}>account_balance</span>
                    </div>
                    Payment Details
                  </div>
                </div>
                <div className="p-8">
                  <div className="info-grid">
                    <div className="info-item">
                      <div className="info-label">Bank Name</div>
                      <div className="info-value">NATIONAL BANK OF COMMERCE (NBC)</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Account Name</div>
                      <div className="info-value">TANZANIA SMALL SCALE ENTERPRENEURS FOUNDATION</div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Account Number</div>
                      <div className="info-value">074172000208</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>*/}

            <div className="section-card" data-delay="300" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
              <div className="p-12 text-center">
                <h3 className="text-3xl font-bold mb-6" style={{ color: 'var(--primary)' }}>{t('welcomePage.readyTitle')}</h3>
                <p className="text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
                  {t('welcomePage.readyDescription')}
                </p>
                <button 
                  onClick={() => navigate('/register/fees')} 
                  className="btn-primary text-xl px-12 py-4"
                  onMouseEnter={handleCursorEnter} 
                  onMouseLeave={handleCursorLeave}
                >
                  {t('common.startRegistration')}
                  <span className="material-symbols-outlined ml-3">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default WelcomePage;
