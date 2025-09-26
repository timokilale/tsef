import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../contexts/TranslationContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './FlowingAwards.css';

const PersonalInfoPage: React.FC = () => {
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

  // Make entire info-item clickable to focus its inner input/select/textarea
  const handleInfoGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const item = target.closest('.info-item') as HTMLElement | null;
    if (!item) return;

    const interactive = item.querySelector('input, select, textarea, [contenteditable="true"]') as HTMLElement | null;
    if (interactive) {
      // Focus the element
      (interactive as HTMLElement).focus();
      // For inputs, also trigger a click to open pickers/keyboard where applicable
      if (interactive.tagName.toLowerCase() === 'input') {
        (interactive as HTMLInputElement).click();
        // Attempt to open native date picker when supported
        try {
          (interactive as any).showPicker?.();
        } catch {}
      }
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
            <h1 className="main-title reveal-text">{t('personalInfoPage.title')}</h1>
            <p className="main-subtitle reveal-text">{t('personalInfoPage.subtitle')}</p>
          </div>

          <div className="section-card" data-delay="100" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
            <div className="card-header">
              <div className="section-title">
                <div className="section-icon">
                  <span className="material-symbols-outlined" style={{fontSize: '18px'}}>person</span>
                </div>
                {t('personalInfoPage.sectionTitle')}
              </div>
            </div>
            
            <form className="p-8 space-y-8" onSubmit={(e) => { e.preventDefault(); navigate('/register/business'); }}>
              <div className="info-grid personal-grid" onClick={handleInfoGridClick}>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.firstName')}</div>
                  <input type="text" placeholder={t('personalInfoPage.firstNamePlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.lastName')}</div>
                  <input type="text" placeholder={t('personalInfoPage.lastNamePlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.email')}</div>
                  <input type="email" placeholder={t('personalInfoPage.emailPlaceholder')} required className="w-full bg-transparent border-none outline-none text-var(--text-secondary) placeholder-var(--text-muted)" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.mobile')}</div>
                  <input type="tel" placeholder={t('personalInfoPage.mobilePlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.street')}</div>
                  <input type="text" placeholder={t('personalInfoPage.streetPlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.ward')}</div>
                  <input type="text" placeholder={t('personalInfoPage.wardPlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.district')}</div>
                  <input type="text" placeholder={t('personalInfoPage.districtPlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.region')}</div>
                  <input type="text" placeholder={t('personalInfoPage.regionPlaceholder')} className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.gender')}</div>
                  <select className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}}>
                    <option value="male">{t('personalInfoPage.genderMale')}</option>
                    <option value="female">{t('personalInfoPage.genderFemale')}</option>
                  </select>
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.dateOfBirth')}</div>
                  <input type="date" className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}} />
                </div>
                <div className="info-item" onMouseEnter={handleCursorEnter} onMouseLeave={handleCursorLeave}>
                  <div className="info-label">{t('personalInfoPage.ageBracket')}</div>
                  <select className="w-full bg-transparent border-none outline-none" style={{color: 'var(--text-secondary)'}}>
                    <option value="0-13">{t('personalInfoPage.ageBracket0')}</option>
                    <option value="14-25">{t('personalInfoPage.ageBracket1')}</option>
                    <option value="26-35">{t('personalInfoPage.ageBracket2')}</option>
                    <option value="36-45">{t('personalInfoPage.ageBracket3')}</option>
                    <option value="46-55">{t('personalInfoPage.ageBracket4')}</option>
                    <option value="56+">{t('personalInfoPage.ageBracket5')}</option>
                  </select>
                </div>
              </div>

              <div className="action-buttons">
                <button
                  type="submit"
                  className="btn-primary"
                  onMouseEnter={handleCursorEnter}
                  onMouseLeave={handleCursorLeave}
                >
                  {t('common.proceedToNext')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default PersonalInfoPage;
