
  (function() {
    // ===== TROCA DE TEMAS (5 PALETAS) =====
    const themes = {
      blue: {
        '--bg-primary': '#F5F7FA',
        '--bg-secondary': '#FFFFFF',
        '--bg-card': 'rgba(255, 255, 255, 0.8)',
        '--text-primary': '#1A1E2B',
        '--text-secondary': '#5B6A7A',
        '--accent': '#0066FF',
        '--accent-light': '#3388FF',
        '--accent-glow': 'rgba(0, 102, 255, 0.3)',
        '--border-light': 'rgba(0, 0, 0, 0.05)',
        '--header-bg': 'rgba(255, 255, 255, 0.7)',
        '--hero-overlay': 'rgba(255, 255, 255, 0.85)'
      },
      orange: {
        '--bg-primary': '#FFF8F0',
        '--bg-secondary': '#FFFFFF',
        '--bg-card': 'rgba(255, 255, 255, 0.8)',
        '--text-primary': '#1E1E1E',
        '--text-secondary': '#6B5B4D',
        '--accent': '#FF6B00',
        '--accent-light': '#FF8A33',
        '--accent-glow': 'rgba(255, 107, 0, 0.25)',
        '--border-light': 'rgba(0, 0, 0, 0.05)',
        '--header-bg': 'rgba(255, 248, 240, 0.7)',
        '--hero-overlay': 'rgba(255, 248, 240, 0.85)'
      },
      green: {
        '--bg-primary': '#F0FDF4',
        '--bg-secondary': '#FFFFFF',
        '--bg-card': 'rgba(255, 255, 255, 0.8)',
        '--text-primary': '#0A1C14',
        '--text-secondary': '#2D5A4B',
        '--accent': '#00C9A7',
        '--accent-light': '#33D4B8',
        '--accent-glow': 'rgba(0, 201, 167, 0.25)',
        '--border-light': 'rgba(0, 0, 0, 0.05)',
        '--header-bg': 'rgba(240, 253, 244, 0.7)',
        '--hero-overlay': 'rgba(240, 253, 244, 0.85)'
      },
      purple: {
        '--bg-primary': '#F8F5FF',
        '--bg-secondary': '#FFFFFF',
        '--bg-card': 'rgba(255, 255, 255, 0.8)',
        '--text-primary': '#1A1025',
        '--text-secondary': '#5B4B6B',
        '--accent': '#8A2BE2',
        '--accent-light': '#A55EEB',
        '--accent-glow': 'rgba(138, 43, 226, 0.25)',
        '--border-light': 'rgba(0, 0, 0, 0.05)',
        '--header-bg': 'rgba(248, 245, 255, 0.7)',
        '--hero-overlay': 'rgba(248, 245, 255, 0.85)'
      },
      red: {
        '--bg-primary': '#FFF5F5',
        '--bg-secondary': '#FFFFFF',
        '--bg-card': 'rgba(255, 255, 255, 0.8)',
        '--text-primary': '#1E0A0A',
        '--text-secondary': '#6B4B4B',
        '--accent': '#E63946',
        '--accent-light': '#EB606B',
        '--accent-glow': 'rgba(230, 57, 70, 0.25)',
        '--border-light': 'rgba(0, 0, 0, 0.05)',
        '--header-bg': 'rgba(255, 245, 245, 0.7)',
        '--hero-overlay': 'rgba(255, 245, 245, 0.85)'
      }
    };

    const root = document.documentElement;
    const themeBtns = document.querySelectorAll('.theme-btn');

    function setTheme(themeName) {
      const theme = themes[themeName];
      if (!theme) return;
      Object.entries(theme).forEach(([prop, value]) => {
        root.style.setProperty(prop, value);
      });
      // Atualizar classe active nos botões
      themeBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === themeName) {
          btn.classList.add('active');
        }
      });
      // Salvar preferência
      localStorage.setItem('motus-theme', themeName);
    }

    themeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        setTheme(btn.dataset.theme);
      });
    });

    // Carregar tema salvo ou padrão (blue)
    const savedTheme = localStorage.getItem('motus-theme') || 'blue';
    setTheme(savedTheme);

    // ===== FORMULÁRIO DE AGENDAMENTO =====
    const form = document.getElementById('formAgendar');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('✅ Agendamento recebido! Em breve entraremos em contato para confirmar sua avaliação gratuita.');
        form.reset();
      });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === "#" || href === "") return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  })();
