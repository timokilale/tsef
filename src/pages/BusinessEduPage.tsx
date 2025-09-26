import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../contexts/TranslationContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './FlowingAwards.css';

const BusinessEduPage: React.FC = () => {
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
      <Header headerRef={headerRef} handleCursorEnter={handleCursorEnter} handleCursorLeave={handleCursorLeave} />

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="main-title reveal-text">{t('businessEduPage.title')}</h1>
            <p className="main-subtitle reveal-text">{t('businessEduPage.subtitle')}</p>
          </div>

          <div className="section-card" data-delay="100" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
            <div className="card-header">
              <div className="section-title">
                <div className="section-icon">
                  <span className="material-symbols-outlined" style={{fontSize: '18px'}}>business_center</span>
                </div>
                {t('businessEduPage.sectionTitle')}
              </div>
            </div>
            
            <div className="p-8 space-y-8">
              <div className="info-grid">
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('businessEduPage.entrepreneurshipType')}</div>
                  <select className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}}>
                    <option value="">{t('businessEduPage.entrepreneurshipPlaceholder')}</option>
                    <option value="technology">{t('businessEduPage.entrepreneurshipTechnology')}</option>
                    <option value="agriculture">{t('businessEduPage.entrepreneurshipAgriculture')}</option>
                    <option value="creative">{t('businessEduPage.entrepreneurshipCreative')}</option>
                    <option value="tourism">{t('businessEduPage.entrepreneurshipTourism')}</option>
                    <option value="other">{t('businessEduPage.entrepreneurshipOther')}</option>
                  </select>
                </div>
                
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('businessEduPage.educationLevel')}</div>
                  <select className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}}>
                    <option value="">{t('businessEduPage.educationPlaceholder')}</option>
                    <option value="primary">{t('businessEduPage.educationPrimary')}</option>
                    <option value="secondary">{t('businessEduPage.educationSecondary')}</option>
                    <option value="university">{t('businessEduPage.educationAdvanced')}</option>
                    <option value="postgraduate">{t('businessEduPage.educationUndergraduate')}</option>
                    <option value="doctorate">{t('businessEduPage.educationPostgraduate')}</option>
                  </select>
                </div>
              </div>

              <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="info-label">{t('businessEduPage.entrepreneurshipDescription')}</div>
                <textarea 
                  rows={5} 
                  placeholder={t('businessEduPage.entrepreneurshipDescriptionPlaceholder')} 
                  className="w-full bg-transparent border-none outline-none resize-none" 
                  style={{color: 'var(--text-secondary)'}}
                />
              </div>

              <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                <div className="info-label">{t('businessEduPage.videoUpload')}</div>
                <div className="mt-4 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-lg" style={{ borderColor: 'rgba(245, 158, 11, 0.25)' }}>
                  <div className="space-y-1 text-center">
                    <span className="material-symbols-outlined text-5xl" style={{ color: 'var(--text-muted)' }}>cloud_upload</span>
                    <div className="flex text-sm" style={{ color: 'var(--text-muted)' }}>
                      <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary/80">
                        <span>{t('common.uploadFile')}</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                      </label>
                      <p className="pl-1">{t('common.dragAndDrop')}</p>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('businessEduPage.videoFormats')}</p>
                  </div>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  onClick={() => navigate('/register/personal')} 
                  className="btn-secondary"
                  onMouseEnter={handleCursorEnter} 
                  onMouseLeave={handleCursorLeave}
                >
                  <span className="material-symbols-outlined mr-2">arrow_back</span>
                  {t('common.back')}
                </button>
                <button 
                  onClick={() => navigate('/register/upload')} 
                  className="btn-primary"
                  onMouseEnter={handleCursorEnter} 
                  onMouseLeave={handleCursorLeave}
                >
                  {t('common.next')}
                  <span className="material-symbols-outlined ml-2">arrow_forward</span>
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

export default BusinessEduPage;
