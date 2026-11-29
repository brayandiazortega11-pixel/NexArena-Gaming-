/**
 * NexArena - Tournaments Module
 * Manages tournament listings, registration, skill filters, and Admin controls (Create & Close).
 */

const Tournaments = {
  STORAGE_KEY: 'nexarena_tournaments_data',
  activeFilter: 'all',

  init() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const defaultTourneys = [
        {
          id: 'tourney_1',
          title: 'Copa NexNovatos - Valorant 5v5',
          game: 'Valorant',
          level: 'rookie',
          levelLabel: '🌱 Solo Novatos (Hierro a Plata)',
          prize: '$300 USD',
          slotsCurrent: 14,
          slotsTotal: 16,
          date: 'Hoy, 19:00 hrs',
          format: 'Eliminación Directa • Bo1',
          status: 'open', // 'open' o 'closed'
          userRegistered: false
        },
        {
          id: 'tourney_2',
          title: 'Rocket League Beginner 3v3 Series',
          game: 'Rocket League',
          level: 'rookie',
          levelLabel: '🌱 Principiante (Bronce a Oro)',
          prize: '$150 USD',
          slotsCurrent: 6,
          slotsTotal: 8,
          date: 'Mañana, 17:00 hrs',
          format: 'Fase de Grupos + Playoffs',
          status: 'open',
          userRegistered: false
        },
        {
          id: 'tourney_3',
          title: 'League of Legends Tier 4 Clash',
          game: 'League of Legends',
          level: 'intermediate',
          levelLabel: '⚔️ Intermedio (Hierro a Oro)',
          prize: '$500 USD',
          slotsCurrent: 28,
          slotsTotal: 32,
          date: 'Sábado, 20:00 hrs',
          format: 'Brackets Suizos',
          status: 'open',
          userRegistered: false
        },
        {
          id: 'tourney_4',
          title: 'Counter-Strike 2 Rookie Cup',
          game: 'Counter-Strike 2',
          level: 'rookie',
          levelLabel: '🌱 Novatos (Silver / Unranked)',
          prize: '$250 USD',
          slotsCurrent: 12,
          slotsTotal: 16,
          date: 'Domingo, 18:00 hrs',
          format: 'Eliminación Directa',
          status: 'open',
          userRegistered: false
        },
        {
          id: 'tourney_5',
          title: 'Fortnite Solos Cero Construcción',
          game: 'Fortnite',
          level: 'open',
          levelLabel: '🔥 Categoría Abierta (Todos los rangos)',
          prize: '$400 USD',
          slotsCurrent: 80,
          slotsTotal: 100,
          date: 'Viernes, 21:00 hrs',
          format: '3 Partidas Acumulativas',
          status: 'open',
          userRegistered: false
        }
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaultTourneys));
    }

    this.render();
  },

  getAll() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  },

  saveAll(tourneys) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tourneys));
    this.render();
  },

  setFilter(filter) {
    this.activeFilter = filter;
    
    // Actualizar botones de filtro
    const filterBtns = document.querySelectorAll('.tourney-filter-btn');
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    this.render();
  },

  render() {
    const container = document.getElementById('tournamentsListContainer');
    if (!container) return;

    const currentUser = Auth.getCurrentUser();
    const isAdmin = currentUser && currentUser.role === 'admin';
    let tourneys = this.getAll();

    // Filtrar por nivel
    if (this.activeFilter !== 'all') {
      tourneys = tourneys.filter(t => t.level === this.activeFilter);
    }

    if (tourneys.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 48px; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px dashed var(--border);">
          <p style="font-size: 1.1rem; font-weight: 700; color: var(--text-soft);">No se encontraron torneos en esta categoría.</p>
          <p style="font-size: 0.85rem; color: var(--text-dim); margin-top: 6px;">Prueba seleccionando otro filtro de habilidad.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = tourneys.map(t => {
      const registered = !!currentUser && (t.registeredUsers || []).includes(currentUser.id);
      const isFull = t.slotsCurrent >= t.slotsTotal;
      const isOpen = t.status === 'open';

      return `
        <div class="tourney-card">
          <div class="tourney-top">
            <span class="tourney-skill-badge skill-${t.level}">
              ${t.levelLabel}
            </span>
            <span class="tourney-status-dot ${isOpen ? 'status-open' : 'status-closed'}">
              <span>●</span>
              <span>${isOpen ? 'Inscripciones Abiertas' : 'Inscripción Cerrada'}</span>
            </span>
          </div>

          <div>
            <h3 class="tourney-name">${t.title}</h3>
            <p style="font-size: 0.82rem; color: var(--primary); font-weight: 600; margin-top: 2px;">🎮 ${t.game}</p>
          </div>

          <div class="tourney-meta-row">
            <div class="meta-item">
              <span class="meta-label">👥 Cupos Ocupados</span>
              <span class="meta-val">${t.slotsCurrent} / ${t.slotsTotal} Equipos</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">🏆 Premio Total</span>
              <span class="meta-val" style="color: var(--accent-orange);">${t.prize}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">📅 Horario</span>
              <span class="meta-val">${t.date}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">⚙️ Formato</span>
              <span class="meta-val">${t.format}</span>
            </div>
          </div>

          <div class="tourney-card-actions">
            <!-- Botón de Jugador: Inscribirme -->
            <button 
              class="btn-submit" 
              style="margin-top: 0; padding: 10px 16px; font-size: 0.85rem; ${registered ? 'background: var(--bg-input); border: 1px solid var(--accent-green); color: var(--accent-green);' : (!isOpen || isFull ? 'opacity: 0.5; cursor: not-allowed;' : '')}"
              onclick="Tournaments.handleRegister('${t.id}')"
              ${(!isOpen || isFull) && !registered ? 'disabled' : ''}
            >
              ${registered ? '✓ Inscrito a este Torneo' : (isFull ? 'Cupos Completos' : (!isOpen ? 'Inscripción Cerrada' : 'Inscribirme Gratis'))}
            </button>

            <!-- Herramientas de Administrador (Crear y Cerrar Torneo) -->
            ${isAdmin ? `
              <button 
                class="btn-hero-secondary"
                style="padding: 10px 14px; font-size: 0.78rem; border-color: ${isOpen ? 'rgba(239, 68, 68, 0.4)' : 'rgba(74, 222, 128, 0.4)'}; color: ${isOpen ? 'var(--accent-red)' : 'var(--accent-green)'}; white-space: nowrap;"
                onclick="Tournaments.toggleTournamentStatus('${t.id}')"
                title="Herramienta de Administrador"
              >
                ${isOpen ? '🔒 Cerrar' : '🟢 Abrir'}
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  },

  handleRegister(tourneyId) {
    const user=Auth.getCurrentUser(); if(!user){document.getElementById("authModal").classList.add("active");return;}
    const tourneys = this.getAll();
    const tourney = tourneys.find(t => t.id === tourneyId);
    if (!tourney) return;

    tourney.registeredUsers ||= [];
    if (tourney.registeredUsers.includes(user.id)) {
      tourney.registeredUsers = tourney.registeredUsers.filter(id=>id!==user.id);
      tourney.slotsCurrent = Math.max(0, tourney.slotsCurrent - 1);
      App.showToast(`Has cancelado tu inscripción en "${tourney.title}".`);
    } else {
      if (tourney.slotsCurrent >= tourney.slotsTotal) {
        App.showToast('Lo sentimos, los cupos para este torneo ya están completos.');
        return;
      }
      if(tourney.status !== "open") return;
      tourney.registeredUsers.push(user.id);
      tourney.slotsCurrent += 1;
      App.showToast(`🎉 ¡Inscripción confirmada en "${tourney.title}"! Recibirás los detalles de tu partida.`);
    }

    this.saveAll(tourneys);
  },

  // Función exclusiva de Administrador: Abrir o Cerrar Torneo
  toggleTournamentStatus(tourneyId) {
    if(Auth.getCurrentUser()?.role !== "admin") return;
    const tourneys = this.getAll();
    const tourney = tourneys.find(t => t.id === tourneyId);
    if (!tourney) return;

    tourney.status = tourney.status === 'open' ? 'closed' : 'open';
    const msg = tourney.status === 'open' 
      ? `🟢 Inscripciones reabiertas para "${tourney.title}".` 
      : `🔒 Inscripciones cerradas para "${tourney.title}". Los brackets han sido bloqueados.`;
    
    App.showToast(msg);
    this.saveAll(tourneys);
  },

  // Función de Administrador: Crear Nuevo Torneo
  createTournament(formData) {
    if(Auth.getCurrentUser()?.role !== "admin") return;
    const tourneys = this.getAll();
    
    const newTourney = {
      id: 'tourney_' + Date.now(),
      title: formData.title,
      game: formData.game,
      level: formData.level, // 'rookie', 'intermediate', 'open'
      levelLabel: formData.level === 'rookie' ? '🌱 Solo Novatos (Iniciación)' : (formData.level === 'intermediate' ? '⚔️ Intermedio' : '🔥 Categoría Abierta'),
      prize: formData.prize || '$100 USD',
      slotsCurrent: 0,
      slotsTotal: parseInt(formData.slotsTotal) || 16,
      date: formData.date || 'Próximo Fin de Semana',
      format: formData.format || 'Eliminación Directa',
      status: 'open',
      userRegistered: false
    };

    tourneys.unshift(newTourney);
    this.saveAll(tourneys);
    App.showToast(`🚀 ¡Torneo "${newTourney.title}" publicado con éxito!`);
  }
};
