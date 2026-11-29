/**
 * NexArena - Communities Module
 * Allows users to find communities, view member counts, and join/leave groups for mutual help and practice.
 */

const Communities = {
  STORAGE_KEY: 'nexarena_communities_data',

  init() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const defaultCommunities = [
        {
          id: 'comm_1',
          name: 'Academia Valorant Novatos',
          game: 'Valorant',
          membersCount: 1420,
          activeOnline: 85,
          focus: '🌱 Puntería básica, humos y comunicación',
          desc: 'Espacio dedicado a jugadores de Hierro a Plata. Organizamos scrims amistosos semanales y coaching guiado sin toxicidad.',
          isJoined: true
        },
        {
          id: 'comm_2',
          name: 'Rocket League Beginners Club',
          game: 'Rocket League',
          membersCount: 890,
          activeOnline: 42,
          focus: '🚗 Rotaciones 3v3 y defensa básica',
          desc: 'Aprende a posicionarte y defender tu portería. Ideal para quienes inician en torneos competitivos y buscan equipo.',
          isJoined: false
        },
        {
          id: 'comm_3',
          name: 'LoL Tier 4 Scrims & Coaching',
          game: 'League of Legends',
          membersCount: 2150,
          activeOnline: 130,
          focus: '⚔️ Macrogame y control de oleadas',
          desc: 'Comunidad enfocada en el Clash de Tier 4 y jugadores principiantes con mentores voluntarios de rango Platino.',
          isJoined: false
        },
        {
          id: 'comm_4',
          name: 'FGC Dojo: SF6 Principiantes',
          game: 'Street Fighter 6',
          membersCount: 640,
          activeOnline: 28,
          focus: '🥊 Anti-airs y confirmación de combos',
          desc: 'Tanto si usas control clásico como moderno, te ayudamos a salir de Bronce sin frustración y con salas de práctica.',
          isJoined: false
        },
        {
          id: 'comm_5',
          name: 'EA FC 24 Tácticas & Amistosos',
          game: 'EA Sports FC 24',
          membersCount: 1100,
          activeOnline: 54,
          focus: '⚽ Creación de jugadas y defensa manual',
          desc: 'Partidos amistosos sin estrés, pruebas de alineaciones y preparación colectiva para las copas de fin de semana.',
          isJoined: true
        },
        {
          id: 'comm_6',
          name: 'Apex Legends Rookie Squads',
          game: 'Apex Legends',
          membersCount: 980,
          activeOnline: 61,
          focus: '🎯 Rotaciones de mapa y manejo de armas',
          desc: 'Encuentra compañeros que no abandonen la partida. Comunidad orientada a subir de rango en equipo con respeto.',
          isJoined: false
        }
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaultCommunities));
    }

    this.render();
  },

  getAll() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  },

  saveAll(list) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    this.render();
  },

  toggleJoin(commId) {
    const list = this.getAll();
    const comm = list.find(c => c.id === commId);
    if (!comm) return;

    comm.isJoined = !comm.isJoined;
    comm.membersCount += comm.isJoined ? 1 : -1;

    const toastMsg = comm.isJoined 
      ? `🎉 ¡Te has unido a "${comm.name}"! Ahora puedes acceder a los canales de práctica.`
      : `Has salido de "${comm.name}".`;

    App.showToast(toastMsg);
    this.saveAll(list);
  },

  render() {
    const container = document.getElementById('communitiesListContainer');
    if (!container) return;

    const list = this.getAll();

    container.innerHTML = list.map(c => `
      <div class="community-card">
        <div class="community-header">
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-cyan);">🎮 ${c.game}</span>
          <span style="font-size: 0.72rem; color: var(--accent-green); background: rgba(74, 222, 128, 0.1); padding: 2px 8px; border-radius: var(--radius-full); font-weight: 600;">
            ● ${c.activeOnline} en línea
          </span>
        </div>

        <div>
          <h3 class="community-name">${c.name}</h3>
          <span class="community-focus" style="margin-top: 6px;">${c.focus}</span>
          <p class="community-desc" style="margin-top: 10px;">${c.desc}</p>
        </div>

        <div class="community-footer">
          <span class="member-counter">
            <span>👥</span>
            <span><strong>${c.membersCount.toLocaleString()}</strong> miembros</span>
          </span>

          <button 
            class="btn-join-comm ${c.isJoined ? 'joined' : 'unjoined'}"
            onclick="Communities.toggleJoin('${c.id}')"
          >
            ${c.isJoined ? '✓ Ya Eres Miembro' : '+ Unirme a Comunidad'}
          </button>
        </div>
      </div>
    `).join('');
  }
};
