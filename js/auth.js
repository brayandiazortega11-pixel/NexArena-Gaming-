/**
 * NexArena - Authentication & Role Management Module
 */

const Auth = {
  CURRENT_USER_KEY: 'nexarena_current_user',
  ALL_USERS_KEY: 'nexarena_registered_users',

  init() {
    // Cargar o inicializar usuarios por defecto
    if (!localStorage.getItem(this.ALL_USERS_KEY)) {
      const defaultUsers = [
        {
          id: 'user_1',
          name: 'Brayan Martínez',
          username: 'GamerNovato_01',
          email: 'gamer@nexarena.gg',
          password: '123',
          role: 'player', // 'player' o 'admin'
          tier: '🌱 Rookie Tier II',
          bio: 'Aspirante a competir en Valorant y Rocket League. En aprendizaje continuo.',
          discord: '@gamernovato#4412',
          avatar: 'GN'
        },
        {
          id: 'user_admin',
          name: 'Carlos Organizador',
          username: 'Admin_Carlos',
          email: 'admin@nexarena.gg',
          password: 'admin',
          role: 'admin',
          tier: '🛡️ Administrador',
          bio: 'Organizador y juez oficial de torneos de NexArena LATAM.',
          discord: '@admin_carlos#9999',
          avatar: 'AD'
        }
      ];
      localStorage.setItem(this.ALL_USERS_KEY, JSON.stringify(defaultUsers));
    }

    this.updateUI();
  },

  getAllUsers() {
    return JSON.parse(localStorage.getItem(this.ALL_USERS_KEY) || '[]');
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(this.CURRENT_USER_KEY) || 'null');
  },

  setCurrentUser(user) {
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
    this.updateUI();
  },

  // Alternar rápidamente entre Jugador y Administrador
  toggleRole() {
    if (this.getCurrentUser()) {
      localStorage.removeItem(this.CURRENT_USER_KEY);
      this.refresh();
      App.showToast('Sesión cerrada.');
    } else document.getElementById('authModal').classList.add('active');
  },
  refresh() {
    this.updateUI();
    Tournaments.render();
    Profile.render();
  },

  login(email, password, selectedRole) {
    const users = this.getAllUsers();
    const found = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
    
    if (found) {
      // Si seleccionó rol, verificar o asignar
      if (selectedRole && found.role !== selectedRole) {
        return {success:false, message:'El rol no corresponde a esta cuenta.'};
      }
      this.setCurrentUser(found);
      this.refresh();
      App.showToast(`¡Bienvenido de nuevo, ${found.username}!`);
      return { success: true, user: found };
    }
    return { success: false, message: 'Correo o contraseña incorrectos. (Prueba: gamer@nexarena.gg / 123)' };
  },

  register(userData) {
    userData.email = userData.email.trim().toLowerCase();
    userData.username = userData.username.trim();
    userData.name = userData.name.trim();
    if (!userData.username || !userData.name || userData.password.length < 6) return {success:false,message:"Completa los datos y usa al menos 6 caracteres."};
    userData.role = "player";
    const users = this.getAllUsers();
    if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
      return { success: false, message: 'Este correo electrónico ya está registrado.' };
    }

    const newUser = {
      id: 'user_' + Date.now(),
      name: userData.name || userData.username,
      username: userData.username,
      email: userData.email,
      password: userData.password,
      role: userData.role || 'player',
      tier: userData.role === 'admin' ? '🛡️ Administrador' : '🌱 Rookie Tier I',
      bio: userData.bio || 'Nuevo competidor en NexArena.',
      discord: userData.discord || '@nuevo_gamer',
      avatar: (userData.username || 'US').substring(0, 2).toUpperCase()
    };

    users.push(newUser);
    localStorage.setItem(this.ALL_USERS_KEY, JSON.stringify(users));
    this.setCurrentUser(newUser);
    this.refresh();
    App.showToast(`¡Cuenta creada con éxito! Nivel inicial asignado: ${newUser.tier}`);
    return { success: true, user: newUser };
  },

  updateUI() {
    let user = this.getCurrentUser();
    const active = !!user;
    const authButton = document.getElementById("openAuthModal");
    if(authButton) authButton.textContent = active ? "Cambiar cuenta" : "Iniciar sesión / Registrarse";
    const profileForm = document.getElementById("profileEditForm");
    if(profileForm) profileForm.style.display = active ? "" : "none";
    const profileButton = document.querySelector("[onclick=\"Auth.toggleRole()\"]");
    if(profileButton) profileButton.textContent = active ? "Cerrar sesión" : "Iniciar sesión";
    user = user || {username:"Invitado",tier:"Sin sesión",avatar:"?",role:"guest"};

    // Actualizar nombre y avatar en el sidebar
    const nameEl = document.getElementById('sidebarUsername');
    const badgeEl = document.getElementById('sidebarUserRank');
    const avatarEl = document.getElementById('sidebarUserAvatar');
    const roleToggleBtn = document.getElementById('roleToggleText');

    if (nameEl) nameEl.textContent = user.username;
    if (badgeEl) badgeEl.textContent = user.tier;
    if (avatarEl) avatarEl.textContent = user.avatar;
    if (roleToggleBtn) {
      roleToggleBtn.textContent = active ? 'Cerrar sesión' : 'Iniciar sesión';
    }

    // Mostrar/Ocultar controles de administrador en toda la app
    const adminOnlyEls = document.querySelectorAll('.admin-only');
    adminOnlyEls.forEach(el => {
      el.style.display = user.role === 'admin' ? '' : 'none';
    });
  }
};
