/**
 * NexArena - Live Matches & Real-Time Chat Simulation Module
 */

const LiveMatches = {
  messages: [
    { user: 'Gamer_Sofi', badge: 'rookie', badgeLabel: '🌱 Rookie', text: '¡Qué buen uso del humo en el punto A! No sabía que se podía colocar desde esa distancia.' },
    { user: 'Mentor_David', badge: 'mentor', badgeLabel: '⭐ Mentor', text: 'Exacto Sofi, ese humo anula la visión del francotirador. Lo practicamos ayer en la comunidad.' },
    { user: 'Lucas_Gaming', badge: 'rookie', badgeLabel: '🌱 Rookie', text: 'Sector 7 está jugando súper coordinado para ser su primer torneo en vivo.' },
    { user: 'Admin_Torneos', badge: 'admin', badgeLabel: '🛡️ Admin', text: '¡Bienvenidos a los nuevos espectadores! Recuerden que las inscripciones para la copa del sábado siguen abiertas.' },
    { user: 'Dani_Noob', badge: 'rookie', badgeLabel: '🌱 Nuevo', text: '¡Viendo esta final me acabo de motivar y me inscribí a la Copa Novatos del sábado!' }
  ],

  init() {
    this.renderChat();
    this.attachChatEvent();
  },

  renderChat() {
    const chatContainer = document.getElementById('liveChatMessages');
    if (!chatContainer) return;

    chatContainer.innerHTML = this.messages.map(m => `
      <div class="chat-msg">
        <div class="msg-author-row">
          <span class="msg-badge ${m.badge}">${m.badgeLabel}</span>
          <span class="msg-author">${m.user}</span>
        </div>
        <p class="msg-text">${m.text}</p>
      </div>
    `).join('');

    chatContainer.scrollTop = chatContainer.scrollHeight;
  },

  attachChatEvent() {
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSendBtn');

    if (sendBtn && input) {
      sendBtn.addEventListener('click', () => this.sendMessage());
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.sendMessage();
      });
    }
  },

  sendMessage() {
    const input = document.getElementById('chatInput');
    if (!input || !input.value.trim()) return;

    const currentUser = Auth.getCurrentUser();
    const isUserAdmin = currentUser && currentUser.role === 'admin';

    const newMsg = {
      user: currentUser ? currentUser.username : 'Gamer_Invitado',
      badge: isUserAdmin ? 'admin' : 'rookie',
      badgeLabel: isUserAdmin ? '🛡️ Admin' : '🌱 Competidor',
      text: input.value.trim()
    };

    this.messages.push(newMsg);
    input.value = '';
    this.renderChat();
  }
};
