/**
 * NexArena - User & Admin Profile Module
 * Handles editable profile information, stats display, and updates.
 */

const Profile = {
  init() {
    this.render();
    this.attachEvents();
  },

  render() {
    const user = Auth.getCurrentUser();
    if (!user) { for (const [id,value] of Object.entries({profGamertag:"Invitado",profRealName:"Inicia sesión",profTierBadge:"Sin sesión",profBio:"",profAvatar:"?"})) { const el=document.getElementById(id); if(el) el.textContent=value; } return; }

    // Poblar campos de perfil
    const gamertagEl = document.getElementById('profGamertag');
    const realNameEl = document.getElementById('profRealName');
    const tierEl = document.getElementById('profTierBadge');
    const bioEl = document.getElementById('profBio');
    const avatarEl = document.getElementById('profAvatar');

    if (gamertagEl) gamertagEl.textContent = user.username;
    if (realNameEl) realNameEl.textContent = `${user.name} • Miembro desde 2026`;
    if (tierEl) tierEl.textContent = user.tier;
    if (bioEl) bioEl.textContent = user.bio;
    if (avatarEl) avatarEl.textContent = user.avatar;

    // Poblar formulario de edición
    const inputGamertag = document.getElementById('editGamertag');
    const inputName = document.getElementById('editName');
    const inputBio = document.getElementById('editBio');
    const inputDiscord = document.getElementById('editDiscord');
    const selectTier = document.getElementById('editTier');

    if (inputGamertag) inputGamertag.value = user.username;
    if (inputName) inputName.value = user.name;
    if (inputBio) inputBio.value = user.bio;
    if (inputDiscord) inputDiscord.value = user.discord || '';
    if (selectTier) selectTier.value = user.tier;
  },

  attachEvents() {
    const form = document.getElementById('profileEditForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.saveProfile();
      });
    }
  },

  saveProfile() {
    const user = Auth.getCurrentUser();
    if (!user) return;

    const inputGamertag = document.getElementById('editGamertag').value.trim();
    const inputName = document.getElementById('editName').value.trim();
    const inputBio = document.getElementById('editBio').value.trim();
    const inputDiscord = document.getElementById('editDiscord').value.trim();
    const selectTier = document.getElementById('editTier').value;

    if (!inputGamertag) {
      App.showToast('El GamerTag no puede estar vacío.');
      return;
    }

    user.username = inputGamertag;
    user.name = inputName || user.name;
    user.bio = inputBio || user.bio;
    user.discord = inputDiscord || user.discord;
    user.tier = selectTier || user.tier;
    user.avatar = inputGamertag.substring(0, 2).toUpperCase();

    // Actualizar en el almacenamiento de usuarios
    const users = Auth.getAllUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem(Auth.ALL_USERS_KEY, JSON.stringify(users));
    }

    Auth.setCurrentUser(user);
    this.render();
    App.showToast('✅ ¡Perfil y estadísticas actualizados con éxito!');
  }
};
