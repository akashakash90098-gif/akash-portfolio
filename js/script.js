/**
 * =============================================================================
 * AKASH V — PERSONAL DEVELOPER PORTFOLIO
 * Pure Vanilla JavaScript (Zero External Dependencies)
 * =============================================================================
 */

(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. DATA CONFIGURATION
  // ---------------------------------------------------------------------------
  const profileData = {
    name: "Akash V",
    title: "Web Developer | AI/ML Engineer Aspirant",
    currentRole: "Web Developer at IndiaFloats / Z6 IT Technologies pvt.ltd",
    location: "Chennai, Tamil Nadu, India",
    email: "akashakash90098@gmail.com",
    phone: "+91 7893302764",
    phoneRaw: "+917893302764",
    whatsapp: "https://wa.me/917893302764",
    whatsappNumber: "7893302764",
    linkedin: "https://www.linkedin.com/in/smartakashcode/",
    github: "https://github.com/akashakash90098-gif",
    resumePdfUrl: "Akash_V_Resume.pdf",
    profilePhotoUrl: "projects/profile-img.png",
    hero: {
      typewriterRoles: [
        "Web Developer",
        "Frontend Developer",
        "AI/ML Engineer Aspirant",
        "AI-Powered Web App Developer"
      ]
    }
  };

  const projectsData = [
    {
      id: "lab-testing-booking",
      title: "Lab Testing & Home Sample Collection Booking System",
      category: "Healthcare Web Application",
      filterCategory: "webapps live",
      isLive: true,
      liveUrl: "https://lab.z6ittechnologies.com/",
      githubUrl: "",
      image: "projects/lab-testing.png",
      description:
        "A web-based healthcare platform that allows patients to book laboratory tests and home sample collection services. It includes patient booking, admin management, staff workflow, report uploads and downloads, payment and collection status tracking, and multilingual support.",
      features: [
        "Online lab test booking",
        "Home sample collection booking",
        "Admin dashboard and booking management",
        "Patient report upload and download workflow",
        "Payment and sample collection status tracking",
        "Multilingual user interface"
      ],
      contributions: "Built end-to-end diagnostic booking and home phlebotomy workflows, admin and staff management dashboards, report upload/download pipelines, status tracking, and multilingual interface support.",
      architecture: "Full-stack PHP and MySQL architecture developed on XAMPP with responsive HTML5, CSS3, Bootstrap, and JavaScript frontend modules for patient booking, admin control, and report delivery.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "XAMPP"]
    },
    {
      id: "agrismart-ai",
      title: "AgriSmart AI",
      category: "AI-Powered Agriculture Web Application",
      filterCategory: "ai live",
      isLive: true,
      liveUrl: "https://agrismart-ai-delta.vercel.app/",
      githubUrl: "",
      image: "projects/agrismart-ai.png",
      description:
        "An agriculture-focused web application designed to help farmers access smart farming information and make better farming decisions using AI-powered features.",
      features: [
        "Plant leaf disease detection",
        "Crop guidance and farming recommendations",
        "Farming calendar and crop schedules",
        "Smart irrigation reminders",
        "Weather and market information, where supported",
        "Multilingual support for farmers"
      ],
      contributions: "Developed modular smart-farming interfaces for leaf disease prediction, crop advisory recommendations, farming calendars, irrigation alerts, weather/mandi market views, and multilingual switching.",
      architecture: "React and Vite single-page web application deployed on Vercel integrating REST API endpoints for disease prediction, crop recommendations, weather forecasts, irrigation controls, and market prices.",
      technologies: ["React", "JavaScript", "Vite", "REST API", "AI / ML", "Vercel"]
    },
    {
      id: "akash-daily-routine",
      title: "Akash Daily Routine",
      category: "Productivity / Personal Website",
      filterCategory: "webapps live",
      isLive: true,
      liveUrl: "https://akashdailyroutine-v.vercel.app/",
      githubUrl: "",
      image: "projects/daily-routine.jpg",
      description:
        "A personal daily routine website designed to organize daily activities, manage time, and maintain a structured schedule.",
      contributions: "Designed and built an intuitive, responsive personal productivity web application with structured daily schedules, time blocking, and clean visual organization.",
      architecture: "Clean modular web architecture deployed on Vercel with responsive CSS layout, interactive time-slot tracking, and zero build dependencies.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Productivity", "Vercel"]
    },
    {
      id: "skillbridge",
      title: "SkillBridge — Student Career Navigator",
      category: "Education / Career Development",
      filterCategory: "webapps live",
      isLive: true,
      liveUrl: "https://skillsbridge-peach.vercel.app/#coding",
      githubUrl: "",
      image: "projects/skillbridge.jpg",
      description:
        "A student-focused career guidance platform designed to help students explore career goals, identify important skills, follow learning roadmaps, and track their coding and project progress.",
      contributions: "Engineered responsive career guidance interface, coding roadmap progression modules, interactive skill badges, and goal-tracking sections.",
      architecture: "Fast single-page web app deployed on Vercel featuring section navigation anchors, interactive roadmap cards, and optimized responsive layouts.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Career Guidance", "Vercel"]
    },
    {
      id: "agrimind-ai",
      title: "AgriMind AI — Smart Agriculture",
      category: "AI / Agriculture",
      filterCategory: "ai live",
      isLive: true,
      liveUrl: "https://agrimind-ai-nu.vercel.app/",
      githubUrl: "",
      image: "projects/agrimind-ai.jpg",
      description:
        "An agriculture-focused web platform designed to support farmers with useful farming information and digital tools for smarter agricultural planning.",
      contributions: "Architected AI-powered agricultural tool layouts, crop planning dashboards, weather-adaptive insight displays, and mobile-friendly advisory modules.",
      architecture: "Modern responsive web architecture deployed on Vercel integrating agricultural data visualizers, AI advisory components, and high-performance UI styling.",
      technologies: ["AI Tools", "Smart Farming", "JavaScript", "UI Design", "Vercel"]
    },
    {
      id: "modern-restaurant",
      title: "Modern Restaurant Website",
      category: "Web Development / UI Design",
      filterCategory: "webapps live",
      isLive: true,
      liveUrl: "https://restaurant-123-henna.vercel.app/",
      githubUrl: "",
      image: "projects/restaurant.jpg",
      description:
        "A modern restaurant website showcasing restaurant information, menu items, and an attractive browsing experience with a responsive interface.",
      contributions: "Crafted contemporary culinary UI design, responsive interactive food menu categories, reservation CTA workflows, and polished dining imagery.",
      architecture: "High-performance static frontend deployed on Vercel with CSS grid/flexbox menus, smooth scrolling transitions, and mobile viewport optimizations.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Vercel"]
    },
    {
      id: "tulip-hospitals",
      title: "Tulips Hospitals",
      category: "Live Production Project",
      filterCategory: "live",
      isLive: true,
      liveUrl: "",
      githubUrl: "",
      image: "projects/tulip-hospitals.jpg",
      description:
        "A live healthcare hospital website project involving website page design, responsive structural layouts, and polished medical service content presentation.",
      contributions: "Contributed to page design, medical content presentation, and responsive mobile alignment for desktop and smart devices.",
      architecture: "Modular HTML5/CSS3 architecture with custom responsive grid, optimized medical asset compression, and cross-browser accessibility.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"]
    },
    {
      id: "dental-care-website",
      title: "Dental Care Website",
      category: "Healthcare Client Project",
      filterCategory: "live",
      isLive: false,
      liveUrl: "",
      githubUrl: "",
      image: "projects/dental-care.jpg",
      description:
        "A dedicated dental care website project involving the structural design and responsive frontend development of an interactive dental workshop registration page.",
      contributions: "Designed and implemented the workshop page layout, scheduling tables, registration forms, and interactive UI cards.",
      architecture: "Bootstrap 5 grid system with vanilla JavaScript form verification, dynamic schedule slots, and accessible interactive cards.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"]
    },
    {
      id: "monaa-medcenter",
      title: "Monaa Medcenter",
      category: "Hospital Web Platform",
      filterCategory: "live",
      isLive: false,
      liveUrl: "",
      githubUrl: "",
      image: "projects/monaa-medcenter.jpg",
      description:
        "A modern hospital web project focused on specialty service-page presentation, smooth visual micro-animations, and structured technical SEO improvements.",
      contributions: "Developed specialty medical service pages, interactive element hover animations, and on-page technical SEO structure.",
      architecture: "Semantic HTML5 page outlines, schema.org medical metadata tags, CSS transition keyframes, and performant image loading.",
      technologies: ["Web Design", "CSS Animations", "SEO Optimization", "JavaScript"]
    },
    {
      id: "function-hall-booking",
      title: "Function Hall Booking System",
      category: "Full-Stack Web Application",
      filterCategory: "webapps",
      isLive: false,
      liveUrl: "",
      githubUrl: "",
      image: "projects/function-hall.jpg",
      description:
        "A comprehensive web-based venue booking system created to manage banquet halls, date-availability tracking, customer reservations, and event records.",
      contributions: "Built responsive frontend booking forms, MySQL database relational schemas, and PHP backend booking scripts.",
      architecture: "Client-server architecture on XAMPP stack with PHP backend validation, relational MySQL tables for hall capacity and date reservations, and session management.",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "XAMPP"]
    },
    {
      id: "ai-vision-chatbot",
      title: "AI Vision Chatbot",
      category: "Experimental / Learning Project",
      filterCategory: "ai",
      isExperimental: true,
      liveUrl: "",
      githubUrl: "",
      image: "projects/ai-vision.jpg",
      description:
        "An experimental machine learning exploration integrating computer vision analysis with interactive conversational AI to understand and process visual inputs.",
      contributions: "Exploration project: studying multimodal vision pipelines, Python inference routines, image feature extraction, and frontend React integration.",
      architecture: "Python ML backend pipeline incorporating OpenCV image pre-processing, convolutional feature extraction, and a reactive chat frontend.",
      technologies: ["Python", "Machine Learning", "Computer Vision", "React.js"]
    }
  ];

  const aiSamples = [
    {
      title: "UI Component Inspection",
      detected: "Navbar, Hero Carousel, Primary CTA Buttons",
      confidence: "98.4%",
      summary: "Detected 4 semantic web layout modules with responsive breakpoint compliance."
    },
    {
      title: "Medical Report Document",
      detected: "Tabular Bloodwork, Diagnostic Metrics, Header Meta",
      confidence: "96.8%",
      summary: "Extracted patient vital indicators and tabular lab metrics for diagnostic dashboarding."
    },
    {
      title: "Venue Floor Plan Analysis",
      detected: "Seating Capacity, Stage Geometry, Exit Routes",
      confidence: "94.2%",
      summary: "Calculated guest capacity envelope for banquet layout planning."
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. PRELOADER INTRO SEQUENCE
  // ---------------------------------------------------------------------------
  function initPreloader() {
    const preloader = document.getElementById('initial-preloader');
    const appWrapper = document.getElementById('app-wrapper');
    const progressBar = document.getElementById('preloader-bar');
    const percentageText = document.getElementById('preloader-pct');
    const statusText = document.getElementById('preloader-status');

    if (!preloader || !appWrapper) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return;
    }

    // Reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      preloader.style.display = 'none';
      appWrapper.classList.remove('portfolio-hidden');
      appWrapper.classList.add('portfolio-revealed');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return;
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const DURATION = 2800; // Slow, deliberate cinematic progress (2.8 seconds)
    let startTime = null;
    let rafId = null;
    let hasFinished = false;

    // Hard failsafe timer: unconditionally unblocks page after 4.8s max
    const hardFailsafe = setTimeout(() => {
      finishTransition();
    }, 4800);

    const finishTransition = () => {
      if (hasFinished) return;
      hasFinished = true;
      clearTimeout(hardFailsafe);
      if (rafId) cancelAnimationFrame(rafId);

      // STEP 1 — Complete Loading (hold 100% status for 400ms)
      if (statusText) statusText.textContent = 'EXPERIENCE READY';
      if (progressBar) progressBar.style.width = '100%';
      if (percentageText) percentageText.textContent = '100%';

      try {
        sessionStorage.setItem('portfolio_intro_played', 'true');
      } catch (e) {}

      // Hold 100% status for 400ms (within 300-500ms requirement)
      setTimeout(() => {
        // STEP 2 — Make "Akash V" huge & forward zoom
        preloader.classList.add('preloader-zoom-phase');

        // STEP 3 — Reveal the Home Page behind the zooming name
        setTimeout(() => {
          appWrapper.classList.remove('portfolio-hidden');
          appWrapper.classList.add('portfolio-revealed');
          preloader.classList.add('preloader-revealing-home');

          document.documentElement.style.overflow = '';
          document.body.style.overflow = '';
        }, 550);

        // Finalize: Remove preloader from DOM
        setTimeout(() => {
          if (preloader && preloader.parentNode) {
            preloader.remove();
          }
        }, 1350);
      }, 400);
    };

    const updateProgress = (now) => {
      if (hasFinished) return;
      if (!startTime) startTime = now;
      const elapsed = now - startTime;

      // Smooth progress curve from 12% to 100%
      const t = Math.min(1, elapsed / DURATION);
      // Gentle S-curve easing for realistic cinematic pacing
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const currentVal = Math.min(100, Math.round(12 + eased * 88));

      if (progressBar) progressBar.style.width = currentVal + '%';
      if (percentageText) percentageText.textContent = String(currentVal).padStart(2, '0') + '%';

      // Dynamic tech status updates as progress climbs
      if (statusText) {
        if (currentVal < 30) {
          statusText.textContent = 'INITIALIZING CORE...';
        } else if (currentVal < 60) {
          statusText.textContent = 'LOADING NEURAL SYSTEMS...';
        } else if (currentVal < 88) {
          statusText.textContent = 'CALIBRATING TECH UNIVERSE...';
        } else if (currentVal < 100) {
          statusText.textContent = 'SYNCHRONIZING INTERFACES...';
        } else {
          statusText.textContent = 'EXPERIENCE READY';
        }
      }

      if (currentVal < 100 && t < 1) {
        rafId = requestAnimationFrame(updateProgress);
      } else {
        finishTransition();
      }
    };

    // Preload essential imagery with short timeout
    const preloadAssets = () => {
      const tasks = [];
      if (document.fonts && document.fonts.ready) {
        tasks.push(document.fonts.ready);
      }
      const imagesToPreload = ['projects/profile-img.png', 'profile-img.png'];
      imagesToPreload.forEach((src) => {
        tasks.push(
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          })
        );
      });
      Promise.race([
        Promise.all(tasks),
        new Promise((r) => setTimeout(r, 400))
      ]).catch(() => {});
    };

    preloadAssets();

    preloader.classList.add('preloader-active');
    rafId = requestAnimationFrame(updateProgress);
  }

  // ---------------------------------------------------------------------------
  // 3. 3D AI UNIVERSE NEURAL CONSTELLATION CANVAS
  // ---------------------------------------------------------------------------
  function initAIUniverse() {
    const canvas = document.getElementById('ai-universe-canvas');
    const container = document.getElementById('ai-universe-wrapper');
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768 || ('ontouchstart' in window);
    const NODE_COUNT = isMobile ? 22 : 46;
    const CONNECT_DIST = isMobile ? 100 : 135;
    const FOV = 400;

    let width = 0;
    let height = 0;
    let animationFrameId = null;
    let isVisibleOnScreen = true;

    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const colors = [
      { r: 0, g: 245, b: 245 },
      { r: 0, g: 207, b: 255 },
      { r: 139, g: 0, b: 255 },
      { r: 6, g: 182, b: 212 }
    ];

    const nodes = [];
    const spreadX = () => (Math.random() - 0.5) * (width * 1.3 || 1200);
    const spreadY = () => (Math.random() - 0.5) * (height * 1.3 || 800);
    const spreadZ = () => (Math.random() - 0.5) * 600;

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        nodes.push({
          x: spreadX(),
          y: spreadY(),
          z: spreadZ(),
          vx: (Math.random() - 0.5) * (isMobile ? 0.3 : 0.55),
          vy: (Math.random() - 0.5) * (isMobile ? 0.3 : 0.55),
          vz: (Math.random() - 0.5) * 0.4,
          baseRadius: Math.random() * 2.2 + 1.2,
          pulseSpeed: Math.random() * 0.03 + 0.015,
          pulsePhase: Math.random() * Math.PI * 2,
          color
        });
      }
    };

    const pulses = [];
    const maybeSpawnPulse = (n1, n2) => {
      if (pulses.length > (isMobile ? 4 : 10)) return;
      if (Math.random() < 0.015) {
        pulses.push({
          from: n1,
          to: n2,
          progress: 0,
          speed: Math.random() * 0.02 + 0.012,
          color: n1.color
        });
      }
    };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      if (ctx.resetTransform) {
        ctx.resetTransform();
      }
      ctx.scale(dpr, dpr);

      if (nodes.length === 0) {
        initNodes();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    const handleMouseMove = (e) => {
      if (isMobile || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - width / 2;
      const mouseY = e.clientY - rect.top - height / 2;

      targetRotY = (mouseX / width) * 0.45;
      targetRotX = -(mouseY / height) * 0.45;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisibleOnScreen = entry.isIntersecting;
          if (isVisibleOnScreen && !animationFrameId && !prefersReducedMotion) {
            renderLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(container);
    }

    const rotate3D = (x, y, z, rx, ry) => {
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x2 = x * cosY + z1 * sinY;
      const z2 = -x * sinY + z1 * cosY;

      return { x: x2, y: y1, z: z2 };
    };

    const renderLoop = () => {
      if (!isVisibleOnScreen) {
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;

      const halfW = width / 2;
      const halfH = height / 2;

      const projected = [];
      const halfLimitX = width * 0.7;
      const halfLimitY = height * 0.7;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          n.pulsePhase += n.pulseSpeed;

          if (n.x < -halfLimitX || n.x > halfLimitX) n.vx *= -1;
          if (n.y < -halfLimitY || n.y > halfLimitY) n.vy *= -1;
          if (n.z < -300 || n.z > 300) n.vz *= -1;
        }

        const rotated = rotate3D(n.x, n.y, n.z, rotX, rotY);
        const depth = rotated.z + FOV;
        if (depth <= 10) continue;

        const scale = FOV / depth;
        const screenX = rotated.x * scale + halfW;
        const screenY = rotated.y * scale + halfH;

        const pulse = Math.sin(n.pulsePhase) * 0.4 + 1;
        const radius = Math.max(0.6, n.baseRadius * scale * pulse);
        const alpha = Math.min(1, Math.max(0.18, scale * 0.95));

        projected.push({
          node: n,
          screenX,
          screenY,
          scale,
          radius,
          alpha,
          color: n.color
        });
      }

      const len = projected.length;
      for (let i = 0; i < len; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < len; j++) {
          const p2 = projected[j];

          const dx = p1.screenX - p2.screenX;
          if (dx > CONNECT_DIST || dx < -CONNECT_DIST) continue;
          const dy = p1.screenY - p2.screenY;
          if (dy > CONNECT_DIST || dy < -CONNECT_DIST) continue;

          const distSq = dx * dx + dy * dy;
          if (distSq < CONNECT_DIST * CONNECT_DIST) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / CONNECT_DIST) * 0.28 * Math.min(p1.alpha, p2.alpha);
            if (lineAlpha > 0.02) {
              ctx.beginPath();
              ctx.moveTo(p1.screenX, p1.screenY);
              ctx.lineTo(p2.screenX, p2.screenY);
              ctx.strokeStyle = `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${lineAlpha})`;
              ctx.lineWidth = Math.max(0.5, 1.1 * ((p1.scale + p2.scale) / 2));
              ctx.stroke();

              maybeSpawnPulse(p1, p2);
            }
          }
        }
      }

      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.progress += p.speed;

        if (p.progress >= 1) {
          pulses.splice(k, 1);
          continue;
        }

        const px = p.from.screenX + (p.to.screenX - p.from.screenX) * p.progress;
        const py = p.from.screenY + (p.to.screenY - p.from.screenY) * p.progress;
        const pAlpha = Math.sin(p.progress * Math.PI) * 0.85;

        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${pAlpha})`;
        ctx.fill();
      }

      for (let i = 0; i < len; i++) {
        const p = projected[i];

        if (p.scale > 0.85) {
          ctx.beginPath();
          ctx.arc(p.screenX, p.screenY, p.radius * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.screenX, p.screenY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();
  }

  // ---------------------------------------------------------------------------
  // 4. HERO TYPEWRITER CYCLER
  // ---------------------------------------------------------------------------
  function initTypewriter() {
    const textTarget = document.getElementById('typewriter-text');
    if (!textTarget) return;

    const roles = profileData.hero.typewriterRoles;
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function tick() {
      const currentRole = roles[roleIdx];
      let typingSpeed = isDeleting ? 45 : 95;

      if (!isDeleting) {
        charIdx++;
        textTarget.textContent = currentRole.substring(0, charIdx);

        if (charIdx === currentRole.length) {
          isDeleting = true;
          typingSpeed = 2000;
        }
      } else {
        charIdx--;
        textTarget.textContent = currentRole.substring(0, charIdx);

        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          typingSpeed = 400;
        }
      }

      setTimeout(tick, typingSpeed);
    }

    setTimeout(tick, 1000);
  }

  // ---------------------------------------------------------------------------
  // 5. NAVBAR SCROLL & MOBILE DRAWER
  // ---------------------------------------------------------------------------
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.nav-hamburger');
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sections = ['home', 'about', 'services', 'skills', 'tech-universe', 'projects', 'contact'];

    // Scroll effect (throttled with requestAnimationFrame to prevent scroll lag)
    let isScrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!isScrollTicking) {
          requestAnimationFrame(() => {
            if (window.scrollY > 40) {
              navbar.classList.add('scrolled');
            } else {
              navbar.classList.remove('scrolled');
            }

            const scrollPos = window.scrollY + 140;
            for (let i = sections.length - 1; i >= 0; i--) {
              const sec = document.getElementById(sections[i]);
              if (sec && sec.offsetTop <= scrollPos) {
                navLinks.forEach((link) => {
                  if (link.getAttribute('href') === '#' + sections[i]) {
                    link.classList.add('active');
                  } else {
                    link.classList.remove('active');
                  }
                });
                break;
              }
            }
            isScrollTicking = false;
          });
          isScrollTicking = true;
        }
      },
      { passive: true }
    );

    // Smooth scroll navigation
    function smoothScrollTo(id) {
      const target = document.getElementById(id);
      if (target) {
        const topOffset = 70;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - topOffset;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    }

    // Attach to all anchor links pointing to #section
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href').substring(1);
        if (targetId && document.getElementById(targetId)) {
          e.preventDefault();
          if (mobileMenu && mobileMenu.classList.contains('open')) {
            toggleMobileMenu(false);
          }
          smoothScrollTo(targetId);
        }
      });
    });

    // Mobile menu toggle
    function toggleMobileMenu(forceState) {
      const isOpen = forceState !== undefined ? forceState : !mobileMenu.classList.contains('open');
      if (isOpen) {
        mobileMenu.classList.add('open');
        mobileMenu.setAttribute('aria-hidden', 'false');
        hamburger.setAttribute('aria-expanded', 'true');
        hamburger.innerHTML = `
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        `;
        document.body.style.overflow = 'hidden';
      } else {
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.innerHTML = `
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" x2="20" y1="12" y2="12"></line>
            <line x1="4" x2="20" y1="6" y2="6"></line>
            <line x1="4" x2="20" y1="18" y2="18"></line>
          </svg>
        `;
        document.body.style.overflow = '';
      }
    }

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => toggleMobileMenu());
      mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
          toggleMobileMenu(false);
        }
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
          toggleMobileMenu(false);
        }
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 868 && mobileMenu.classList.contains('open')) {
          toggleMobileMenu(false);
        }
      }, { passive: true });
    }

    // Connect Hero buttons
    const btnExplore = document.getElementById('hero-btn-explore');
    if (btnExplore) {
      btnExplore.addEventListener('click', () => smoothScrollTo('projects'));
    }
    const btnContact = document.getElementById('hero-btn-contact');
    if (btnContact) {
      btnContact.addEventListener('click', () => smoothScrollTo('contact'));
    }
  }

  // ---------------------------------------------------------------------------
  // 6. SKILLS ANIMATION (Horizontal Bars + Circular SVG Meters)
  // ---------------------------------------------------------------------------
  function initSkills() {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const circleRadius = 42;
    const circumference = 2 * Math.PI * circleRadius; // ~263.89

    // Initialize circular progress strokeDasharray & strokeDashoffset
    const circularMeters = document.querySelectorAll('.circle-progress');
    circularMeters.forEach((circle) => {
      circle.style.strokeDasharray = circumference;
      circle.style.strokeDashoffset = circumference;
    });

    const triggerSkillsAnimation = () => {
      // 1. Horizontal Bars
      const barFills = document.querySelectorAll('.skill-progress-fill');
      barFills.forEach((fill) => {
        const level = fill.getAttribute('data-level');
        if (level) {
          fill.style.width = level + '%';
        }
      });

      // 2. Circular SVG Meters
      circularMeters.forEach((circle) => {
        const level = parseInt(circle.getAttribute('data-level') || '0', 10);
        const offset = circumference - (circumference * level) / 100;
        circle.style.strokeDashoffset = offset;
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            triggerSkillsAnimation();
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(skillsSection);
    } else {
      triggerSkillsAnimation();
    }
  }

  // ---------------------------------------------------------------------------
  // 7. PROJECTS FILTER & CAROUSEL SLIDER CONTROLS
  // ---------------------------------------------------------------------------
  function initProjects() {
    const track = document.getElementById('projects-track');
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const dotsContainer = document.getElementById('projects-dots');
    const btnNavLeft = document.getElementById('projects-nav-left');
    const btnNavRight = document.getElementById('projects-nav-right');
    const btnPillLeft = document.getElementById('projects-pill-left');
    const btnPillRight = document.getElementById('projects-pill-right');

    if (!track) return;

    let activeCategory = 'all';

    function getVisibleCards() {
      return Array.from(track.querySelectorAll('.project-card')).filter(
        (card) => card.style.display !== 'none'
      );
    }

    function updatePaginationDots(activeIndex = 0) {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      const visible = getVisibleCards();

      visible.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `project-dot ${idx === activeIndex ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to project ${idx + 1}`);
        dot.setAttribute('title', `Project ${idx + 1}`);
        dot.addEventListener('click', () => scrollToIndex(idx));
        dotsContainer.appendChild(dot);
      });
    }

    function scrollToIndex(idx) {
      const visible = getVisibleCards();
      if (!visible[idx]) return;
      const card = visible[idx];
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: 'smooth'
      });
    }

    function handleScroll(direction) {
      const visible = getVisibleCards();
      if (visible.length === 0) return;

      const card = visible[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const step = card ? card.offsetWidth + gap : 320;
      const { scrollLeft, scrollWidth, clientWidth } = track;
      if (scrollWidth <= clientWidth + 2) return;

      if (direction === 'left') {
        if (scrollLeft <= 10) {
          track.scrollTo({ left: scrollWidth - clientWidth, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: -step, behavior: 'smooth' });
        }
      } else {
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: step, behavior: 'smooth' });
        }
      }
    }

    // Scroll listener updating active dot
    const onScrollUpdate = () => {
      const visible = getVisibleCards();
      if (visible.length === 0) return;
      const card = visible[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const step = card.offsetWidth + gap;
      if (step <= 0) return;
      const idx = Math.min(
        Math.max(0, Math.round(track.scrollLeft / step)),
        visible.length - 1
      );

      const dots = dotsContainer ? dotsContainer.querySelectorAll('.project-dot') : [];
      dots.forEach((dot, dIdx) => {
        if (dIdx === idx) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    track.addEventListener('scroll', onScrollUpdate, { passive: true });
    window.addEventListener('resize', onScrollUpdate, { passive: true });

    // Filter Buttons
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', function () {
        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');

        activeCategory = this.getAttribute('data-filter') || 'all';

        const allCards = track.querySelectorAll('.project-card');
        allCards.forEach((card) => {
          const cardCat = card.getAttribute('data-category') || '';
          const cats = cardCat.split(/\s+/);
          if (activeCategory === 'all' || cats.includes(activeCategory) || cardCat === activeCategory) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });

        track.scrollTo({ left: 0, behavior: 'smooth' });
        updatePaginationDots(0);
      });
    });

    if (btnNavLeft) btnNavLeft.addEventListener('click', () => handleScroll('left'));
    if (btnNavRight) btnNavRight.addEventListener('click', () => handleScroll('right'));
    if (btnPillLeft) btnPillLeft.addEventListener('click', () => handleScroll('left'));
    if (btnPillRight) btnPillRight.addEventListener('click', () => handleScroll('right'));

    updatePaginationDots(0);
  }

  // ---------------------------------------------------------------------------
  // 8. PROJECT DETAILS & AI SIMULATOR MODAL
  // ---------------------------------------------------------------------------
  function initProjectModal() {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const footerCloseBtn = document.getElementById('modal-footer-close');

    if (!backdrop) return;

    let selectedSampleIdx = 0;

    function openModal(projectId) {
      const project = projectsData.find((p) => p.id === projectId);
      if (!project) return;

      document.getElementById('modal-badge').textContent = project.category;
      document.getElementById('modal-title').textContent = project.title;

      const imgEl = document.getElementById('modal-img');
      imgEl.src = project.image;
      imgEl.alt = project.title;

      document.getElementById('modal-desc').textContent = project.description;

      const featuresSection = document.getElementById('modal-features-section');
      const featuresList = document.getElementById('modal-features-list');
      if (featuresSection && featuresList) {
        if (Array.isArray(project.features) && project.features.length > 0) {
          featuresList.innerHTML = '';
          project.features.forEach((feat) => {
            const li = document.createElement('li');
            li.textContent = feat;
            featuresList.appendChild(li);
          });
          featuresSection.style.display = 'flex';
        } else {
          featuresSection.style.display = 'none';
        }
      }

      const contribSection = document.getElementById('modal-contrib-section');
      if (project.contributions) {
        contribSection.style.display = 'flex';
        document.getElementById('modal-contrib').textContent = project.contributions;
      } else {
        contribSection.style.display = 'none';
      }

      const archSection = document.getElementById('modal-arch-section');
      if (project.architecture) {
        archSection.style.display = 'flex';
        document.getElementById('modal-arch').textContent = project.architecture;
      } else {
        archSection.style.display = 'none';
      }

      // AI Simulator
      const aiSimBox = document.getElementById('modal-ai-sim');
      if (project.id === 'ai-vision-chatbot') {
        aiSimBox.style.display = 'block';
        selectedSampleIdx = 0;
        renderAiSim();
      } else {
        aiSimBox.style.display = 'none';
      }

      // Technologies
      const tagsContainer = document.getElementById('modal-tags');
      tagsContainer.innerHTML = '';
      project.technologies.forEach((tech) => {
        const tag = document.createElement('span');
        tag.className = 'project-tag';
        tag.textContent = tech;
        tagsContainer.appendChild(tag);
      });

      // Links
      const liveBtn = document.getElementById('modal-live-link');
      if (project.liveUrl) {
        liveBtn.href = project.liveUrl;
        liveBtn.style.display = 'inline-flex';
      } else {
        liveBtn.style.display = 'none';
      }

      const githubBtn = document.getElementById('modal-github-link');
      if (project.githubUrl) {
        githubBtn.href = project.githubUrl;
        githubBtn.style.display = 'inline-flex';
      } else {
        githubBtn.style.display = 'none';
      }

      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function renderAiSim() {
      const tabs = document.querySelectorAll('.ai-sim-tab');
      tabs.forEach((tab, idx) => {
        if (idx === selectedSampleIdx) {
          tab.classList.add('active');
        } else {
          tab.classList.remove('active');
        }
      });

      const sample = aiSamples[selectedSampleIdx];
      if (sample) {
        document.getElementById('ai-sim-detected').textContent = sample.detected;
        document.getElementById('ai-sim-confidence').textContent = sample.confidence;
        document.getElementById('ai-sim-summary').textContent = sample.summary;
      }
    }

    // Tab buttons click
    document.querySelectorAll('.ai-sim-tab').forEach((tab) => {
      tab.addEventListener('click', function () {
        selectedSampleIdx = parseInt(this.getAttribute('data-sample') || '0', 10);
        renderAiSim();
      });
    });

    function closeModal() {
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Attach click listeners to cards
    document.querySelectorAll('.project-card').forEach((card) => {
      const projectId = card.getAttribute('data-id');
      const imgBox = card.querySelector('.project-image-box');
      const title = card.querySelector('.project-title');
      const detailsBtn = card.querySelector('.project-details-btn');

      if (imgBox) {
        imgBox.addEventListener('click', () => openModal(projectId));
      }
      if (title) {
        title.addEventListener('click', () => openModal(projectId));
      }
      if (detailsBtn) {
        detailsBtn.addEventListener('click', () => openModal(projectId));
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (footerCloseBtn) footerCloseBtn.addEventListener('click', closeModal);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 9. CONTACT FORM & CLIPBOARD ACTIONS
  // ---------------------------------------------------------------------------
  function initContact() {
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const phoneLink = document.getElementById('contact-phone-link');
    const phoneNotice = document.getElementById('phone-copied-notice');
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status-msg');
    let copyResetTimer = null;
    let phoneNoticeTimer = null;

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
      }
      return fallbackCopy(text);
    }

    function fallbackCopy(text) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }

    // Copy Email
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function (e) {
        e.preventDefault();
        copyText(profileData.email).then(() => {
          clearTimeout(copyResetTimer);
          copyEmailBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="cyan-accent">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span id="copy-email-label">Copied</span>
          `;
          copyResetTimer = setTimeout(() => {
            copyEmailBtn.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
              </svg>
              <span id="copy-email-label">Copy</span>
            `;
          }, 2200);
        }).catch(() => {});
      });
    }

    // Phone Click
    if (phoneLink) {
      phoneLink.addEventListener('click', function () {
        if (phoneNotice) {
          clearTimeout(phoneNoticeTimer);
          phoneNotice.style.display = 'flex';
          phoneNoticeTimer = setTimeout(() => {
            phoneNotice.style.display = 'none';
          }, 3500);
        }
        copyText(profileData.phoneRaw).catch(() => {});
      });
    }

    // Form Submission
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !email || !message) {
          showFormStatus(
            'error',
            'Please fill in your Name, Email, and Message before submitting.'
          );
          return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          showFormStatus('error', 'Please provide a valid email address.');
          return;
        }

        const subjectEncoded = encodeURIComponent(
          subject || `Portfolio Inquiry from ${name}`
        );
        const bodyEncoded = encodeURIComponent(
          `Hi Akash,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
        );

        const mailtoLink = `mailto:${profileData.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

        showFormStatus(
          'info',
          `Draft prepared! Opening your email client to message Akash (${profileData.email}). You can also copy the email directly.`
        );

        window.location.href = mailtoLink;
      });
    }

    function showFormStatus(type, msg) {
      if (!formStatus) return;
      formStatus.className = `form-status-msg active ${type}`;
      formStatus.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 16v-4"></path>
            <path d="M12 8h.01"></path>
          </svg>
          <span></span>
        </div>
      `;
      const span = formStatus.querySelector('span');
      if (span) span.textContent = msg;
    }
  }


  // ---------------------------------------------------------------------------
  // 10. MY TECH UNIVERSE (INTERACTIVE 3D SOLAR CONSTELLATION)
  // ---------------------------------------------------------------------------
  function initTechUniverse() {
    const canvas = document.getElementById('tech-universe-canvas');
    const container = document.getElementById('universe-canvas-container');
    const detailPanel = document.getElementById('universe-detail-panel');
    const hudTooltip = document.getElementById('universe-hud-tooltip');
    const hudName = document.getElementById('hud-name');
    const hudCategory = document.getElementById('hud-category');
    const resetBtn = document.getElementById('univ-reset-btn');
    const pauseBtn = document.getElementById('univ-pause-btn');
    const pauseIcon = document.getElementById('univ-pause-icon');
    const pauseText = document.getElementById('univ-pause-text');
    const filterBtns = document.querySelectorAll('.univ-filter-btn');
    const quickPillsContainer = document.getElementById('universe-quick-pills');
    const accessibleList = document.getElementById('universe-accessible-list');

    // Panel elements
    const panelCloseBtn = document.getElementById('panel-close-btn');
    const panelPrevBtn = document.getElementById('panel-prev-btn');
    const panelNextBtn = document.getElementById('panel-next-btn');
    const panelCategory = document.getElementById('panel-category');
    const panelStatusPill = document.getElementById('panel-status-pill');
    const panelStatusText = document.getElementById('panel-status-text');
    const panelPlanetIcon = document.getElementById('panel-planet-icon');
    const panelTechName = document.getElementById('panel-tech-name');
    const panelOrbitLevel = document.getElementById('panel-orbit-level');
    const panelDescription = document.getElementById('panel-description');
    const panelSkillsList = document.getElementById('panel-skills-list');
    const panelProjectsList = document.getElementById('panel-projects-list');
    const panelCounter = document.getElementById('panel-counter');

    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 9 Required Technology Planets with Authentic Akash V Data
    const planetsData = [
      {
        id: "html-css",
        name: "HTML and CSS",
        category: "web",
        categoryLabel: "Web & Frontend",
        orbitIndex: 1,
        orbitRadiusRel: 0.30,
        angle: 0.0,
        speed: 0.0055,
        radius: 15,
        color: "#FF6B4A",
        accentColor: "#00F5F5",
        symbol: "HTML",
        orbitLevel: "Orbit I • Foundational Web",
        status: "Production-Ready / Strong Foundation",
        statusType: "production",
        description: "Foundational markup and styling standards for authoring semantic, accessible, high-performance web applications with advanced Flexbox, CSS Grid, and custom keyframe animations.",
        skills: ["Semantic HTML5", "CSS Grid & Flexbox", "Keyframe Animations", "Responsive Mobile-First", "CSS Variables", "WCAG Accessibility"],
        projects: [
          { title: "Tulips Hospitals (Live Client)", desc: "Production healthcare website page design and responsive medical service layouts.", isLive: true, url: "https://raw6it.com/tulipshospitals/" },
          { title: "Monaa Medcenter", desc: "Hospital web platform with specialty medical service presentation and micro-animations.", isLive: false }
        ]
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "web",
        categoryLabel: "Web & Frontend",
        orbitIndex: 1,
        orbitRadiusRel: 0.38,
        angle: Math.PI,
        speed: 0.0048,
        radius: 16,
        color: "#F7DF1E",
        accentColor: "#00CFFF",
        symbol: "JS",
        orbitLevel: "Orbit I • Dynamic Frontend",
        status: "Advanced Working Knowledge",
        statusType: "core",
        description: "Modern ECMAScript (ES6+) for interactive DOM manipulation, custom Canvas rendering physics, asynchronous API requests, and responsive client-side architectures.",
        skills: ["ES6+ Syntax", "DOM APIs", "Async / Await & Fetch", "HTML5 Canvas Physics", "Event Architecture", "Component State"],
        projects: [
          { title: "Tulips Hospitals (Live)", desc: "Interactive mobile navigation, dynamic medical department sliders, and responsive UI.", isLive: true, url: "https://raw6it.com/tulipshospitals/" },
          { title: "Dental Care Registration", desc: "Workshop booking verification, scheduling tables, and interactive card flows.", isLive: false }
        ]
      },
      {
        id: "react",
        name: "React.js",
        category: "web",
        categoryLabel: "Web & Frontend",
        orbitIndex: 2,
        orbitRadiusRel: 0.48,
        angle: Math.PI * 0.55,
        speed: 0.0040,
        radius: 17,
        color: "#61DAFB",
        accentColor: "#8B00FF",
        symbol: "React",
        orbitLevel: "Orbit II • Component Systems",
        status: "Actively Practicing / Intermediate",
        statusType: "practicing",
        description: "Declarative, component-based library for structuring single-page applications, managing stateful components via hooks, and building scalable user interfaces.",
        skills: ["React Functional Components", "Hooks (useState, useEffect, useRef)", "Props & State Flows", "Virtual DOM", "Modular UI Architecture"],
        projects: [
          { title: "AI Vision Chatbot Frontend", desc: "Reactive multimodal chat interface for user image submissions and inference feedback.", isLive: false }
        ]
      },
      {
        id: "sql",
        name: "SQL and Databases",
        category: "core",
        categoryLabel: "Core & Systems",
        orbitIndex: 2,
        orbitRadiusRel: 0.56,
        angle: Math.PI * 1.55,
        speed: 0.0036,
        radius: 16,
        color: "#0098FF",
        accentColor: "#00F5F5",
        symbol: "SQL",
        orbitLevel: "Orbit II • Relational Data",
        status: "Solid Working Knowledge",
        statusType: "core",
        description: "Relational database management, schema design, table normalization, and SQL querying for transactional web applications and customer records.",
        skills: ["Relational Database Design", "Complex Joins & Aggregations", "Table Normalization", "MySQL / MariaDB", "CRUD Operations", "Data Integrity"],
        projects: [
          { title: "Function Hall Booking System", desc: "Relational MySQL schema for banquet capacity, customer reservations, and availability tracking.", isLive: false }
        ]
      },
      {
        id: "python",
        name: "Python",
        category: "ai",
        categoryLabel: "AI & Data Science",
        orbitIndex: 3,
        orbitRadiusRel: 0.65,
        angle: Math.PI * 0.20,
        speed: 0.0030,
        radius: 18,
        color: "#38BDF8",
        accentColor: "#FACC15",
        symbol: "Py",
        orbitLevel: "Orbit III • Algorithmic Core",
        status: "Proficient / Core Focus",
        statusType: "core",
        description: "Versatile high-level programming language powering my algorithmic foundations, machine learning experimentation, computer vision scripts, and automated data pipelines.",
        skills: ["Python 3", "OOP Architecture", "Algorithm Design", "OpenCV Integration", "Data Structures", "API Communication"],
        projects: [
          { title: "AI Vision Chatbot", desc: "Python ML inference pipeline with OpenCV image processing & multimodal chat.", isLive: false }
        ]
      },
      {
        id: "git",
        name: "Git and GitHub",
        category: "core",
        categoryLabel: "Core & Systems",
        orbitIndex: 3,
        orbitRadiusRel: 0.73,
        angle: Math.PI * 1.20,
        speed: 0.0026,
        radius: 15,
        color: "#F05032",
        accentColor: "#8B00FF",
        symbol: "Git",
        orbitLevel: "Orbit III • Version Control",
        status: "Proficient Daily Driver",
        statusType: "production",
        description: "Distributed version control system and collaborative development platform for branching workflows, commit discipline, repository management, and deployment.",
        skills: ["Git CLI Commands", "Branching & Merging", "Commit Discipline", "GitHub Repositories", "Markdown Docs", "Static Site Deployment"],
        projects: [
          { title: "All Production & Academic Repositories", desc: "Daily version control across client projects, university labs, and personal explorations.", isLive: false }
        ]
      },
      {
        id: "numpy-pandas",
        name: "NumPy and Pandas",
        category: "ai",
        categoryLabel: "AI & Data Science",
        orbitIndex: 4,
        orbitRadiusRel: 0.82,
        angle: Math.PI * 0.75,
        speed: 0.0022,
        radius: 16,
        color: "#3B82F6",
        accentColor: "#10B981",
        symbol: "NP/PD",
        orbitLevel: "Orbit IV • Data Engineering",
        status: "In Progress / Project Application",
        statusType: "learning",
        description: "Fundamental Python libraries for numerical computing, multidimensional array manipulation, tabular data cleaning, statistical transforms, and exploratory analysis.",
        skills: ["ndarray Operations", "DataFrame Manipulation", "Data Cleaning & Imputation", "Vectorized Math", "Exploratory Data Analysis (EDA)"],
        projects: [
          { title: "B.Tech AI & ML Practical Labs", desc: "Dataset wrangling, statistical feature scaling, and preprocessing pipelines for ML models.", isLive: false }
        ]
      },
      {
        id: "machine-learning",
        name: "Machine Learning",
        category: "ai",
        categoryLabel: "AI & Data Science",
        orbitIndex: 4,
        orbitRadiusRel: 0.91,
        angle: Math.PI * 1.75,
        speed: 0.0018,
        radius: 18,
        color: "#10B981",
        accentColor: "#00F5F5",
        symbol: "ML",
        orbitLevel: "Orbit IV • Intelligent Systems",
        status: "Specialization Focus / B.Tech CSE (AI & ML)",
        statusType: "specialization",
        description: "Core discipline of my B.Tech engineering curriculum encompassing supervised learning, classification, regression, model evaluation, and computer vision feature extraction.",
        skills: ["Supervised & Unsupervised Learning", "Classification & Regression", "Computer Vision (OpenCV)", "Model Metrics (Accuracy/F1)", "Feature Engineering"],
        projects: [
          { title: "AI Vision Chatbot", desc: "Multimodal prototype classifying visual inputs paired with conversational reasoning.", isLive: false }
        ]
      },
      {
        id: "generative-ai",
        name: "Generative AI",
        category: "ai",
        categoryLabel: "AI & Data Science",
        orbitIndex: 5,
        orbitRadiusRel: 1.00,
        angle: Math.PI * 0.40,
        speed: 0.0014,
        radius: 20,
        color: "#A855F7",
        accentColor: "#00F5F5",
        symbol: "GenAI",
        orbitLevel: "Orbit V • Frontier Intelligence",
        status: "Actively Exploring / Emerging Focus",
        statusType: "exploring",
        description: "Exploring frontier artificial intelligence including Large Language Models (LLMs), prompt engineering, multimodal architectures, and autonomous coding agents.",
        skills: ["Prompt Engineering", "LLM APIs & Tools", "Multimodal Reasoning", "Agentic Workflows", "Vector Embeddings Exploration"],
        projects: [
          { title: "Multimodal Chatbot Research", desc: "Exploring multimodal LLM integration and conversational AI agent capabilities.", isLive: false }
        ]
      }
    ];

    // Synapse Connections between related technologies
    const synapses = [
      ['python', 'numpy-pandas'],
      ['numpy-pandas', 'machine-learning'],
      ['machine-learning', 'generative-ai'],
      ['html-css', 'javascript'],
      ['javascript', 'react'],
      ['javascript', 'sql'],
      ['git', 'python'],
      ['git', 'javascript'],
      ['python', 'machine-learning']
    ];

    // Travelling Synapse Light Pulses
    const pulses = [
      { synapseIdx: 0, progress: 0.1, speed: 0.006 },
      { synapseIdx: 1, progress: 0.4, speed: 0.005 },
      { synapseIdx: 2, progress: 0.7, speed: 0.004 },
      { synapseIdx: 3, progress: 0.2, speed: 0.007 },
      { synapseIdx: 4, progress: 0.6, speed: 0.006 },
      { synapseIdx: 5, progress: 0.3, speed: 0.005 },
      { synapseIdx: 6, progress: 0.8, speed: 0.004 },
      { synapseIdx: 7, progress: 0.5, speed: 0.006 },
      { synapseIdx: 8, progress: 0.9, speed: 0.005 }
    ];

    // State Variables
    let width = 0;
    let height = 0;
    let animId = null;
    let isVisible = true;
    let isPaused = prefersReducedMotion;
    let activeFilter = 'all';
    let hoveredPlanet = null;
    let selectedPlanetIndex = -1;

    // Viewport & Pan Controls
    let panX = 0;
    let panY = 0;
    let targetPanX = 0;
    let targetPanY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;

    // Perspective / Tilt Settings
    const tilt = -0.14; // Subtle 2.5D orbital tilt angle in radians
    const ellipseRatio = 0.58; // Y-compression for celestial depth

    // Starfield Generation
    const STAR_COUNT = 110;
    const stars = [];
    function initStars() {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random(),
          y: Math.random(),
          size: Math.random() * 1.8 + 0.6,
          baseAlpha: Math.random() * 0.6 + 0.25,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
          phase: Math.random() * Math.PI * 2,
          color: i % 5 === 0 ? '#00F5F5' : i % 8 === 0 ? '#8B00FF' : '#FFFFFF'
        });
      }
    }
    initStars();

    // Populate Quick Selector Pills and Accessible List
    function populateQuickControls() {
      if (quickPillsContainer) {
        quickPillsContainer.innerHTML = '';
        planetsData.forEach((planet, index) => {
          const pill = document.createElement('button');
          pill.className = 'quick-planet-pill';
          pill.dataset.index = index;
          pill.setAttribute('aria-label', 'Inspect ' + planet.name);
          pill.innerHTML = `
            <span class="quick-planet-dot" style="background: ${planet.color}; box-shadow: 0 0 6px ${planet.color}"></span>
            <span>${planet.name}</span>
          `;
          pill.addEventListener('click', () => {
            selectPlanet(index);
          });
          pill.addEventListener('mouseenter', () => {
            hoveredPlanet = planet;
          });
          pill.addEventListener('mouseleave', () => {
            if (selectedPlanetIndex === -1) {
              hoveredPlanet = null;
            }
          });
          quickPillsContainer.appendChild(pill);
        });
      }

      if (accessibleList) {
        accessibleList.innerHTML = '';
        const list = document.createElement('ul');
        planetsData.forEach((p, index) => {
          const item = document.createElement('li');
          item.innerHTML = `
            <button class="sr-only-btn" style="color: #00F5F5; background: none; border: 1px solid rgba(0,245,245,0.3); padding: 4px 8px; margin: 4px; cursor: pointer;">
              <strong>${p.name}</strong> (${p.categoryLabel}) - Status: ${p.status}
            </button>
          `;
          const btn = item.querySelector('button');
          btn.addEventListener('click', () => selectPlanet(index));
          list.appendChild(item);
        });
        accessibleList.appendChild(list);
      }
    }
    populateQuickControls();

    // Resize Handler with Retina DPI
    function handleResize() {
      const rect = container.getBoundingClientRect();
      width = rect.width || 800;
      height = rect.height || 620;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    // Planet Selection & Detail Panel Display
    function selectPlanet(index) {
      if (index < 0 || index >= planetsData.length) return;
      selectedPlanetIndex = index;
      const planet = planetsData[index];

      // Update Detail Panel Content
      if (panelCategory) panelCategory.textContent = planet.categoryLabel;
      if (panelStatusText) panelStatusText.textContent = planet.status;
      if (panelStatusPill) {
        panelStatusPill.className = 'panel-status-pill status-' + planet.statusType;
      }
      if (panelPlanetIcon) {
        panelPlanetIcon.textContent = planet.symbol;
        panelPlanetIcon.style.borderColor = planet.color;
        panelPlanetIcon.style.boxShadow = '0 0 16px ' + planet.color;
      }
      if (panelTechName) panelTechName.textContent = planet.name;
      if (panelOrbitLevel) panelOrbitLevel.textContent = planet.orbitLevel;
      if (panelDescription) panelDescription.textContent = planet.description;

      if (panelSkillsList) {
        panelSkillsList.innerHTML = planet.skills
          .map((s) => `<span class="panel-skill-chip">${s}</span>`)
          .join('');
      }

      if (panelProjectsList) {
        panelProjectsList.innerHTML = planet.projects
          .map((proj) => `
            <div class="panel-project-card">
              <div class="panel-project-title-row">
                <span class="panel-project-title">${proj.title}</span>
                ${proj.isLive ? '<span class="panel-project-badge">Live Production</span>' : '<span class="panel-project-badge" style="background: rgba(139,0,255,0.15); color: #C084FC; border-color: rgba(139,0,255,0.3);">Project</span>'}
              </div>
              <p class="panel-project-desc">${proj.desc}</p>
              ${proj.url ? `<a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="panel-project-link">View Live Website &rarr;</a>` : ''}
            </div>
          `)
          .join('');
      }

      if (panelCounter) {
        panelCounter.textContent = `${index + 1} / ${planetsData.length}`;
      }

      // Open Panel
      if (detailPanel) {
        detailPanel.classList.add('panel-open');
        detailPanel.setAttribute('aria-hidden', 'false');
      }

      // Highlight active pill in quick selector
      if (quickPillsContainer) {
        const pills = quickPillsContainer.querySelectorAll('.quick-planet-pill');
        pills.forEach((p, idx) => {
          if (idx === index) {
            p.classList.add('active');
          } else {
            p.classList.remove('active');
          }
        });
      }
    }

    function closeDetailPanel() {
      if (detailPanel) {
        detailPanel.classList.remove('panel-open');
        detailPanel.setAttribute('aria-hidden', 'true');
      }
      selectedPlanetIndex = -1;
      if (quickPillsContainer) {
        const pills = quickPillsContainer.querySelectorAll('.quick-planet-pill');
        pills.forEach((p) => p.classList.remove('active'));
      }
    }

    // Detail Panel Event Listeners
    if (panelCloseBtn) {
      panelCloseBtn.addEventListener('click', closeDetailPanel);
    }
    if (panelPrevBtn) {
      panelPrevBtn.addEventListener('click', () => {
        const nextIdx = (selectedPlanetIndex - 1 + planetsData.length) % planetsData.length;
        selectPlanet(nextIdx);
      });
    }
    if (panelNextBtn) {
      panelNextBtn.addEventListener('click', () => {
        const nextIdx = (selectedPlanetIndex + 1) % planetsData.length;
        selectPlanet(nextIdx);
      });
    }

    // Keyboard navigation (Esc to close, Left/Right to cycle)
    window.addEventListener('keydown', (e) => {
      if (detailPanel && detailPanel.classList.contains('panel-open')) {
        if (e.key === 'Escape') {
          closeDetailPanel();
        } else if (e.key === 'ArrowLeft') {
          const nextIdx = (selectedPlanetIndex - 1 + planetsData.length) % planetsData.length;
          selectPlanet(nextIdx);
        } else if (e.key === 'ArrowRight') {
          const nextIdx = (selectedPlanetIndex + 1) % planetsData.length;
          selectPlanet(nextIdx);
        }
      }
    });

    // Reset View Button
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        targetPanX = 0;
        targetPanY = 0;
        activeFilter = 'all';
        filterBtns.forEach((btn) => {
          const isAll = btn.dataset.filter === 'all';
          btn.classList.toggle('active', isAll);
          btn.setAttribute('aria-selected', String(isAll));
        });
        closeDetailPanel();
      });
    }

    // Pause / Resume Button
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        if (pauseText) pauseText.textContent = isPaused ? 'Resume' : 'Pause';
        if (pauseIcon) {
          if (isPaused) {
            pauseIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
          } else {
            pauseIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
          }
        }
      });
    }

    // Category Filter Buttons
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        activeFilter = btn.dataset.filter || 'all';
      });
    });

    // Mouse & Touch Tracking
    let mouseX = -9999;
    let mouseY = -9999;
    let dragDistance = 0;

    function getCanvasCoordinates(e) {
      const rect = canvas.getBoundingClientRect();
      const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
      const clientX = touch ? touch.clientX : e.clientX;
      const clientY = touch ? touch.clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    }

    function findPlanetAt(x, y) {
      const hitScale = width < 520 ? 0.78 : 1;
      for (let i = 0; i < planetsData.length; i++) {
        const p = planetsData[i];
        if (p.screenX !== undefined && p.screenY !== undefined) {
          const hitR = p.radius * hitScale + 14;
          if (Math.hypot(x - p.screenX, y - p.screenY) <= hitR) {
            return p;
          }
        }
      }
      return null;
    }

    canvas.addEventListener('mousemove', (e) => {
      const coords = getCanvasCoordinates(e);
      mouseX = coords.x;
      mouseY = coords.y;
      hoveredPlanet = findPlanetAt(mouseX, mouseY);

      if (isDragging) {
        const dx = coords.x - dragStartX;
        const dy = coords.y - dragStartY;
        dragDistance += Math.hypot(dx, dy);
        targetPanX += dx;
        targetPanY += dy;
        dragStartX = coords.x;
        dragStartY = coords.y;
      }
    });

    canvas.addEventListener('mousedown', (e) => {
      const coords = getCanvasCoordinates(e);
      isDragging = true;
      dragDistance = 0;
      dragStartX = coords.x;
      dragStartY = coords.y;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    canvas.addEventListener('mouseleave', () => {
      mouseX = -9999;
      mouseY = -9999;
      isDragging = false;
      if (hudTooltip) hudTooltip.classList.remove('visible');
    });

    // Touch Support
    canvas.addEventListener('touchstart', (e) => {
      const coords = getCanvasCoordinates(e);
      mouseX = coords.x;
      mouseY = coords.y;
      hoveredPlanet = findPlanetAt(mouseX, mouseY);
      isDragging = true;
      dragDistance = 0;
      dragStartX = coords.x;
      dragStartY = coords.y;
    }, { passive: true });

    canvas.addEventListener('touchmove', (e) => {
      const coords = getCanvasCoordinates(e);
      mouseX = coords.x;
      mouseY = coords.y;
      if (isDragging) {
        const dx = coords.x - dragStartX;
        const dy = coords.y - dragStartY;
        dragDistance += Math.hypot(dx, dy);
        targetPanX += dx * 0.8;
        targetPanY += dy * 0.8;
        dragStartX = coords.x;
        dragStartY = coords.y;
      }
    }, { passive: true });

    canvas.addEventListener('touchend', (e) => {
      isDragging = false;
      if (dragDistance < 8) {
        const coords = getCanvasCoordinates(e);
        const tapped = findPlanetAt(coords.x, coords.y) || hoveredPlanet;
        if (tapped) {
          selectPlanet(planetsData.indexOf(tapped));
        }
      }
    });

    // Canvas Click Interaction
    canvas.addEventListener('click', (e) => {
      if (dragDistance >= 6) return;
      const coords = getCanvasCoordinates(e);
      const clicked = findPlanetAt(coords.x, coords.y) || hoveredPlanet;
      if (clicked) {
        selectPlanet(planetsData.indexOf(clicked));
      } else if (selectedPlanetIndex !== -1) {
        // Clicked outside planet
        closeDetailPanel();
      }
    });

    // Intersection Observer to Pause Loop when offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // =========================================================================
    // MAIN RENDER LOOP
    // =========================================================================
    let lastTime = performance.now();

    function render(currentTime) {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Smooth pan damping
      panX += (targetPanX - panX) * 0.1;
      panY += (targetPanY - panY) * 0.1;
      // Clamp pan bounds
      targetPanX = Math.max(-150, Math.min(150, targetPanX));
      targetPanY = Math.max(-100, Math.min(100, targetPanY));

      // Calculate Center with slight shift when detail panel is open on desktop
      const isDesktop = width > 992;
      const targetCenterX = isDesktop && detailPanel && detailPanel.classList.contains('panel-open')
        ? width * 0.40
        : width * 0.50;
      
      const centerX = targetCenterX + panX;
      const centerY = height * 0.50 + panY;

      // Base radius scaled to canvas dimension (reserve edge padding on mobile so labels never clip)
      const isCompact = width < 520;
      const planetScale = isCompact ? 0.78 : 1;
      const maxOrbitRadius = isCompact
        ? Math.min(width * 0.39, height * 0.40, 320)
        : Math.min(width * 0.44, height * 0.46, 320);

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.phase += s.twinkleSpeed;
        }
        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.25;
        const starX = (s.x * width + panX * 0.15) % width;
        const starY = (s.y * height + panY * 0.15) % height;

        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, alpha));
        ctx.beginPath();
        ctx.arc(starX < 0 ? starX + width : starX, starY < 0 ? starY + height : starY, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Draw 5 Concentric Elliptical Orbit Rings
      const uniqueOrbits = [0.28, 0.42, 0.60, 0.78, 1.00];
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      uniqueOrbits.forEach((rel, orbitIdx) => {
        const rx = maxOrbitRadius * rel;
        const ry = rx * ellipseRatio;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = orbitIdx === 2 ? 'rgba(0, 245, 245, 0.22)' : 'rgba(0, 245, 245, 0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.restore();
      });

      // 3. Update Planet Coordinates
      // When the mouse is kept on any skill planet (or detail panel is open), the universe stops orbiting!
      const isUniverseStopped = isPaused || Boolean(hoveredPlanet) || selectedPlanetIndex !== -1;

      planetsData.forEach((planet) => {
        if (!isUniverseStopped) {
          planet.angle += planet.speed;
        }

        const rx = maxOrbitRadius * planet.orbitRadiusRel;
        const ry = rx * ellipseRatio;

        const rawX = Math.cos(planet.angle) * rx;
        const rawY = Math.sin(planet.angle) * ry;

        // Apply 2.5D orbital tilt rotation
        planet.screenX = centerX + (rawX * cosT - rawY * sinT);
        planet.screenY = centerY + (rawX * sinT + rawY * cosT);

        // Filter Opacity check
        const matchesFilter = activeFilter === 'all' || planet.category === activeFilter;
        planet.targetAlpha = matchesFilter ? 1.0 : 0.22;
        planet.currentAlpha = planet.currentAlpha !== undefined
          ? planet.currentAlpha + (planet.targetAlpha - planet.currentAlpha) * 0.1
          : planet.targetAlpha;
      });

      // 4. Draw Constellation Synapse Lines & Light Pulses
      const planetMap = {};
      planetsData.forEach((p) => { planetMap[p.id] = p; });

      synapses.forEach((pair, synIdx) => {
        const p1 = planetMap[pair[0]];
        const p2 = planetMap[pair[1]];
        if (!p1 || !p2) return;

        const isHighlight = (hoveredPlanet && (hoveredPlanet.id === p1.id || hoveredPlanet.id === p2.id)) ||
                            (selectedPlanetIndex !== -1 && (planetsData[selectedPlanetIndex].id === p1.id || planetsData[selectedPlanetIndex].id === p2.id));

        const baseAlpha = Math.min(p1.currentAlpha, p2.currentAlpha);

        ctx.beginPath();
        ctx.moveTo(p1.screenX, p1.screenY);
        ctx.lineTo(p2.screenX, p2.screenY);
        ctx.strokeStyle = isHighlight
          ? `rgba(0, 245, 245, ${0.75 * baseAlpha})`
          : `rgba(0, 245, 245, ${0.18 * baseAlpha})`;
        ctx.lineWidth = isHighlight ? 1.8 : 1.0;
        ctx.setLineDash(isHighlight ? [] : [3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw Travelling Pulse
        if (!prefersReducedMotion && pulses[synIdx]) {
          const pulse = pulses[synIdx];
          if (!isUniverseStopped) {
            pulse.progress += pulse.speed;
            if (pulse.progress > 1) pulse.progress = 0;
          }

          const pulseX = p1.screenX + (p2.screenX - p1.screenX) * pulse.progress;
          const pulseY = p1.screenY + (p2.screenY - p1.screenY) * pulse.progress;

          const pGlow = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 6);
          pGlow.addColorStop(0, '#FFFFFF');
          pGlow.addColorStop(0.5, p1.color);
          pGlow.addColorStop(1, 'transparent');

          ctx.fillStyle = pGlow;
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 5. Draw Central Core Sun ("AKASH V // TECH CORE")
      const coreRadius = Math.max(22, Math.min(30, width * 0.035));
      const coronaPulse = Math.sin(currentTime * 0.002) * 4;

      // Outer Corona Glow
      const corona = ctx.createRadialGradient(
        centerX, centerY, coreRadius * 0.4,
        centerX, centerY, coreRadius * 2.8 + coronaPulse
      );
      corona.addColorStop(0, 'rgba(0, 245, 245, 0.45)');
      corona.addColorStop(0.4, 'rgba(0, 207, 255, 0.25)');
      corona.addColorStop(0.8, 'rgba(139, 0, 255, 0.12)');
      corona.addColorStop(1, 'transparent');

      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius * 2.8 + coronaPulse, 0, Math.PI * 2);
      ctx.fill();

      // Core Solid Sphere
      const coreGrad = ctx.createRadialGradient(
        centerX - coreRadius * 0.3, centerY - coreRadius * 0.3, coreRadius * 0.1,
        centerX, centerY, coreRadius
      );
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.4, '#00F5F5');
      coreGrad.addColorStop(0.85, '#007A99');
      coreGrad.addColorStop(1, '#051824');

      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      // Core Ring
      ctx.strokeStyle = 'rgba(0, 245, 245, 0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius + 4, 0, Math.PI * 2);
      ctx.stroke();

      // Core Center Emblem Text
      ctx.fillStyle = '#051824';
      ctx.font = `bold ${Math.floor(coreRadius * 0.48)}px 'Outfit', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('AV', centerX, centerY);

      // Core Label Underneath
      ctx.fillStyle = 'rgba(0, 245, 245, 0.85)';
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText('AKASH V // CORE', centerX, centerY + coreRadius + 18);

      // 6. Draw Planets & Detect Hover
      let newHovered = null;

      planetsData.forEach((planet, index) => {
        const isSelected = selectedPlanetIndex === index;
        const scaledRadius = planet.radius * planetScale;
        const dist = Math.hypot(mouseX - planet.screenX, mouseY - planet.screenY);
        const isHovered = dist <= scaledRadius + 12;

        if (isHovered) {
          newHovered = planet;
        }

        ctx.save();
        ctx.globalAlpha = planet.currentAlpha;

        // Highlight Aura if hovered or selected
        if (isHovered || isSelected) {
          const auraRadius = scaledRadius * 2.4;
          const auraGrad = ctx.createRadialGradient(
            planet.screenX, planet.screenY, scaledRadius * 0.5,
            planet.screenX, planet.screenY, auraRadius
          );
          auraGrad.addColorStop(0, planet.color);
          auraGrad.addColorStop(0.5, planet.accentColor);
          auraGrad.addColorStop(1, 'transparent');

          ctx.fillStyle = auraGrad;
          ctx.beginPath();
          ctx.arc(planet.screenX, planet.screenY, auraRadius, 0, Math.PI * 2);
          ctx.fill();

          // Targeting Reticle for Selected Planet
          if (isSelected) {
            ctx.strokeStyle = '#00F5F5';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(planet.screenX, planet.screenY, scaledRadius + 8, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // Planet Body 3D Radial Gradient
        const r = isHovered ? scaledRadius * 1.15 : scaledRadius;
        const bodyGrad = ctx.createRadialGradient(
          planet.screenX - r * 0.35, planet.screenY - r * 0.35, r * 0.1,
          planet.screenX, planet.screenY, r
        );
        bodyGrad.addColorStop(0, '#FFFFFF');
        bodyGrad.addColorStop(0.3, planet.color);
        bodyGrad.addColorStop(0.85, planet.accentColor || '#0B2030');
        bodyGrad.addColorStop(1, '#05121E');

        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(planet.screenX, planet.screenY, r, 0, Math.PI * 2);
        ctx.fill();

        // Outer Glow Outline
        ctx.strokeStyle = planet.color;
        ctx.lineWidth = isHovered || isSelected ? 2 : 1.2;
        ctx.beginPath();
        ctx.arc(planet.screenX, planet.screenY, r, 0, Math.PI * 2);
        ctx.stroke();

        // Planetary Orbital Ring for Special Nodes (ML, GenAI, SQL)
        if (['machine-learning', 'generative-ai', 'sql'].includes(planet.id)) {
          ctx.save();
          ctx.translate(planet.screenX, planet.screenY);
          ctx.rotate(tilt * 2);
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.7, r * 0.45, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `${planet.color}88`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }

        // Planet Symbol Inside (scaled dynamically so multi-char symbols fit cleanly inside sphere)
        const symLen = planet.symbol.length;
        const symRatio = symLen >= 5 ? 0.40 : symLen === 4 ? 0.48 : symLen === 3 ? 0.56 : 0.72;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.max(7, Math.floor(r * symRatio))}px 'JetBrains Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(planet.symbol, planet.screenX, planet.screenY);

        // Planet Label Underneath
        const labelFontSize = isCompact ? 10 : (isHovered || isSelected ? 12 : 11);
        ctx.fillStyle = isHovered || isSelected ? '#FFFFFF' : 'rgba(245, 247, 250, 0.85)';
        ctx.font = `${isHovered || isSelected ? 'bold' : '500'} ${labelFontSize}px 'Outfit', sans-serif`;
        ctx.fillText(planet.name, planet.screenX, planet.screenY + r + (isCompact ? 11 : 14));

        ctx.restore();
      });

      // Update Hover & Cursor State
      hoveredPlanet = newHovered;
      canvas.style.cursor = hoveredPlanet ? 'pointer' : (isDragging ? 'grabbing' : 'grab');

      // Update Live HUD Tooltip
      if (hoveredPlanet && hudTooltip) {
        hudName.textContent = hoveredPlanet.name;
        hudCategory.textContent = hoveredPlanet.categoryLabel;
        hudTooltip.style.left = hoveredPlanet.screenX + 'px';
        hudTooltip.style.top = hoveredPlanet.screenY + 'px';
        hudTooltip.classList.add('visible');
      } else if (hudTooltip) {
        hudTooltip.classList.remove('visible');
      }
    }

    // Start Animation Loop
    animId = requestAnimationFrame(render);
  }


  // ---------------------------------------------------------------------------
  // 10. FOOTER & BACK TO TOP
  // ---------------------------------------------------------------------------
  function initFooter() {
    const yearSpan = document.getElementById('footer-year');
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  // ---------------------------------------------------------------------------
  // INITIALIZATION ON DOM CONTENT LOADED
  // ---------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initAIUniverse();
    initTypewriter();
    initNavbar();
    initSkills();
    initTechUniverse();
    initProjects();
    initProjectModal();
    initContact();
    initFooter();
  });
})();
