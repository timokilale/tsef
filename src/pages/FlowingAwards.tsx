import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './FlowingAwards.css';
const FlowingAwards: React.FC = () => {
  const { t } = useTranslation();
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitted'>('idle');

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
      
      // Fade out and remove trail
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
      
      // Create ripple effect every 200ms
      if (now - lastRippleTime > 200) {
        createRipple(mouseX, mouseY);
        lastRippleTime = now;
      }
      
      // Create trail effect more frequently
      if (Math.random() > 0.7) {
        createTrail(mouseX, mouseY);
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Create multiple ripples on click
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
      // Clean up any remaining trail elements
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

    // Observe elements after component mounts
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

  // Initialize reveal text animations on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal-text').forEach((el, index) => {
        setTimeout(() => {
          el.classList.add('visible');
        }, index * 200);
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.pointerEvents = 'none';
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
    
    // Simulate submission
    setTimeout(() => {
      setSubmitStatus('submitted');
    }, 1000);
  };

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
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="main-title reveal-text">{t('flowingAwardsPage.title')}</h1>
            <p className="main-subtitle reveal-text">{t('flowingAwardsPage.subtitle')}</p>
          </div>

          <div className="space-y-8">
            {/* Personal Information */}
            <div className="section-card" data-delay="100" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
              <div className="card-header">
                <div className="flex justify-between items-start">
                  <div className="section-title">
                    <div className="section-icon">
                      <span className="material-symbols-outlined" style={{fontSize: '18px'}}>person</span>
                    </div>
                    {t('flowingAwardsPage.personalInfo')}
                  </div>
                  <a href="#" className="edit-btn" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                    <span className="material-symbols-outlined" style={{fontSize: '16px'}}>edit</span>
                    {t('common.edit')}
                  </a>
                </div>
              </div>
              <div className="info-grid">
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.firstName')}</div>
                  <div className="info-value">Juma</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.lastName')}</div>
                  <div className="info-value">Khamis</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.email')}</div>
                  <div className="info-value">juma.khamis@example.com</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.mobileNumber')}</div>
                  <div className="info-value">+255 789 654 321</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.location')}</div>
                  <div className="info-value">Zanzibar, Tanzania</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.gender')}</div>
                  <div className="info-value">Male</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.dateOfBirth')}</div>
                  <div className="info-value">15-08-1990</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.ageBracket')}</div>
                  <div className="info-value">31-40</div>
                </div>
              </div>
            </div>

            {/* Entrepreneurship Details */}
            <div className="section-card" data-delay="200" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
              <div className="card-header">
                <div className="flex justify-between items-start">
                  <div className="section-title">
                    <div className="section-icon">
                      <span className="material-symbols-outlined" style={{fontSize: '18px'}}>business_center</span>
                    </div>
                    {t('flowingAwardsPage.entrepreneurshipDetails')}
                  </div>
                  <a href="#" className="edit-btn" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                    <span className="material-symbols-outlined" style={{fontSize: '16px'}}>edit</span>
                    {t('common.edit')}
                  </a>
                </div>
              </div>
              <div className="info-grid">
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.entrepreneurshipType')}</div>
                  <div className="info-value">Agribusiness</div>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('flowingAwardsPage.uploadedVideo')}</div>
                  <div className="status-indicator">
                    <div className="status-icon">
                      <span className="material-symbols-outlined" style={{fontSize: '12px', color: 'white'}}>check</span>
                    </div>
                    video_pitch.mp4
                  </div>
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Education */}
              <div className="section-card" data-delay="300" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="card-header">
                  <div className="flex justify-between items-start">
                    <div className="section-title">
                      <div className="section-icon">
                        <span className="material-symbols-outlined" style={{fontSize: '18px'}}>school</span>
                      </div>
                      {t('flowingAwardsPage.education')}
                    </div>
                    <a href="#" className="edit-btn" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                      <span className="material-symbols-outlined" style={{fontSize: '16px'}}>edit</span>
                      {t('common.edit')}
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                    <div className="info-label">{t('flowingAwardsPage.educationLevel')}</div>
                    <div className="info-value">Bachelor's Degree</div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="section-card" data-delay="400" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="card-header">
                  <div className="flex justify-between items-start">
                    <div className="section-title">
                      <div className="section-icon">
                        <span className="material-symbols-outlined" style={{fontSize: '18px'}}>payments</span>
                      </div>
                      {t('flowingAwardsPage.payment')}
                    </div>
                    <a href="#" className="edit-btn" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                      <span className="material-symbols-outlined" style={{fontSize: '16px'}}>edit</span>
                      {t('common.edit')}
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                    <div className="info-label">{t('flowingAwardsPage.uploadedSlip')}</div>
                    <div className="status-indicator">
                      <div className="status-icon">
                        <span className="material-symbols-outlined" style={{fontSize: '12px', color: 'white'}}>check</span>
                      </div>
                      payment_slip.pdf
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Passport Photo */}
              <div className="section-card" data-delay="500" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="card-header">
                  <div className="flex justify-between items-start">
                    <div className="section-title">
                      <div className="section-icon">
                        <span className="material-symbols-outlined" style={{fontSize: '18px'}}>account_box</span>
                      </div>
                      {t('flowingAwardsPage.passportPhoto')}
                    </div>
                    <a href="#" className="edit-btn" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                      <span className="material-symbols-outlined" style={{fontSize: '16px'}}>edit</span>
                      {t('common.edit')}
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <div className="status-indicator">
                    <div className="status-icon">
                      <span className="material-symbols-outlined" style={{fontSize: '12px', color: 'white'}}>check</span>
                    </div>
                    passport_photo.jpg
                  </div>
                </div>
              </div>

              {/* Registration */}
              <div className="section-card" data-delay="600" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="card-header">
                  <div className="flex justify-between items-start">
                    <div className="section-title">
                      <div className="section-icon">
                        <span className="material-symbols-outlined" style={{fontSize: '18px'}}>category</span>
                      </div>
                      {t('flowingAwardsPage.registration')}
                    </div>
                    <a href="#" className="edit-btn" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                      <span className="material-symbols-outlined" style={{fontSize: '16px'}}>edit</span>
                      {t('common.edit')}
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                    <div className="info-label">{t('flowingAwardsPage.categoryFee')}</div>
                    <div className="info-value">Individual - TZS 10,000</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              className="btn-primary" 
              onClick={handleSubmit}
              onMouseEnter={handleCursorEnter} 
              onMouseLeave={handleCursorLeave}
              style={{
                background: submitStatus === 'submitted' 
                  ? 'linear-gradient(135deg, #10B981, #059669)' 
                  : undefined
              }}
            >
              {submitStatus === 'submitted' ? (
                <>
                  <span className="material-symbols-outlined">check_circle</span>
                  <span>{t('common.submitSuccess')}</span>
                </>
              ) : (
                <span>{t('common.submit')}</span>
              )}
            </button>
            <button 
              className="btn-secondary"
              onMouseEnter={handleCursorEnter} 
              onMouseLeave={handleCursorLeave}
            >
              <span>{t('common.goBackToEdit')}</span>
            </button>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-12">
            <p className="text-gray-400 reveal-text">{t('flowingAwardsPage.footerNote')}</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default FlowingAwards;
