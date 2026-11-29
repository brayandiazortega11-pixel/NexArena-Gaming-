/**
 * NexArena - Core Application Controller
 * Manages SPA tab routing, mobile drawer, toasts, and modals.
 */

const App = {
  currentTab: 'dashboard',

  init() {
    Auth.init();
    FlipCards.render();
    Tournaments.init();
    Communities.init();
    LiveMatches.init();
    Profile.init();

    this.attachNavEvents();
    this.attachModalEvents();
    this.attachSearchFilter();

    // Comprobar si hay hash en la URL (ej: #torneos)
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(`view-${hash}`)) {
      this.navigateTo(hash);
    }
  },

  navigateTo(tabName) {
    const targetSection = document.getElementById(`view-${tabName}`);
    if (!targetSection) return;

    // Actualizar secciones
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    targetSection.classList.add('active');

    // Actualizar items de navegación activa
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.tab === tabName);
    });

    this.currentTab = tabName;
    window.location.hash = tabName;

    // En móviles, cerrar el sidebar si está abierto
    this.closeMobileSidebar();

    // Scroll suave hacia arriba
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  attachNavEvents() {
    // Clics en la barra de navegación
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = item.dataset.tab;
        if (tab) this.navigateTo(tab);
      });
    });

    // Menú hamburguesa móvil
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (menuToggle && sidebar && backdrop) {
      menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('active');
      });

      backdrop.addEventListener('click', () => {
        this.closeMobileSidebar();
      });
    }

    // Role switcher rápido
    const roleToggleBtn = document.getElementById('roleToggleBtn');
    if (roleToggleBtn) {
      roleToggleBtn.addEventListener('click', () => {
        Auth.toggleRole();
      });
    }
  },

  closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
  },

  attachModalEvents() {
    // Modal Crear Torneo
    const openCreateBtn = document.getElementById('openCreateModal');
    const createModal = document.getElementById('createTournamentModal');
    const closeCreateBtn = document.getElementById('closeCreateModal');
    const createForm = document.getElementById('createTournamentForm');

    if (openCreateBtn && createModal) {
      openCreateBtn.addEventListener('click', () => {
        createModal.classList.add('active');
      });
    }

    if (closeCreateBtn && createModal) {
      closeCreateBtn.addEventListener('click', () => {
        createModal.classList.remove('active');
      });
    }

    if (createForm) {
      createForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = {
          title: document.getElementById('tourneyTitle').value,
          game: document.getElementById('tourneyGame').value,
          level: document.getElementById('tourneyLevel').value,
          prize: document.getElementById('tourneyPrize').value,
          slotsTotal: document.getElementById('tourneySlots').value,
          format: document.getElementById('tourneyFormat').value,
          date: document.getElementById('tourneyDate').value
        };

        Tournaments.createTournament(formData);
        createModal.classList.remove('active');
        createForm.reset();
        this.navigateTo('torneos');
      });
    }

    // Modal Autenticación
    const openAuthBtn = document.getElementById('openAuthModal');
    const authModal = document.getElementById('authModal');
    const closeAuthBtn = document.getElementById('closeAuthModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authTabLogin = document.getElementById('authTabLogin');
    const authTabRegister = document.getElementById('authTabRegister');

    if (openAuthBtn && authModal) {
      openAuthBtn.addEventListener('click', () => {
        authModal.classList.add('active');
      });
    }

    if (closeAuthBtn && authModal) {
      closeAuthBtn.addEventListener('click', () => {
        authModal.classList.remove('active');
      });
    }

    if (authTabLogin && authTabRegister) {
      authTabLogin.addEventListener('click', () => {
        authTabLogin.classList.add('active');
        authTabRegister.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
      });

      authTabRegister.addEventListener('click', () => {
        authTabRegister.classList.add('active');
        authTabLogin.classList.remove('active');
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;
        const role = document.getElementById('loginRole').value;

        const res = Auth.login(email, pass, role);
        if (res.success) {
          authModal.classList.remove('active');
          loginForm.reset();
        } else {
          alert(res.message);
        }
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userData = {
          name: document.getElementById('regName').value,
          username: document.getElementById('regUsername').value,
          email: document.getElementById('regEmail').value,
          password: document.getElementById('regPassword').value,
          role: document.getElementById('regRole').value
        };

        const res = Auth.register(userData);
        if (res.success) {
          authModal.classList.remove('active');
          registerForm.reset();
        } else {
          alert(res.message);
        }
      });
    }
  },

  attachSearchFilter() {
    const searchInput = document.getElementById('globalSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        FlipCards.render();
        return;
      }

      // Filtrar tarjetas de juegos
      const cards = document.querySelectorAll('.flip-card-wrapper');
      cards.forEach(card => {
        const title = card.querySelector('.card-game-title')?.textContent.toLowerCase() || '';
        const genre = card.querySelector('.card-badge-top-right')?.textContent.toLowerCase() || '';
        card.style.display = (title.includes(query) || genre.includes(query)) ? '' : 'none';
      });
    });
  },

  showToast(message) {
    let toast = document.getElementById('appToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'appToast';
      toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #131c33;
        color: #f4f7ff;
        border: 1px solid #746dff;
        padding: 14px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.6);
        font-size: 0.88rem;
        font-weight: 600;
        z-index: 1000;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28);
        max-width: 90vw;
      `;
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
    }, 4000);
  }
};

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
