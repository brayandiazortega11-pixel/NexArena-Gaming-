/**
 * NexArena - 3D Flip Game Cards Controller
 * Implements interactive 3D rotation with game cover front and tournament details back.
 */

const FlipCards = {
  games: [
    {
      id: 'val_1',
      name: 'Valorant',
      genre: 'FPS Táctico',
      activePlayers: '48.2K',
      activeTourneysCount: 12,
      coverUrl: 'assets/images/valorant.jpg',
      tournament: {
        title: 'Copa NexNovatos (5v5)',
        level: '🌱 Solo Novatos (Hierro a Plata)',
        prize: '$300 USD',
        slots: '14 / 16 Equipos',
        slotsPercent: 88,
        date: 'Hoy, 19:00 hrs',
        stats: 'K/D Balanceado • 0 Smurfs'
      }
    },
    {
      id: 'cs2_1',
      name: 'Counter-Strike 2',
      genre: 'FPS Competitivo',
      activePlayers: '38.9K',
      activeTourneysCount: 9,
      coverUrl: 'assets/images/cs2.jpg',
      tournament: {
        title: 'CS2 Rookie Series Cup',
        level: '🌱 Principiante (Plata 1 - 4)',
        prize: '$250 USD',
        slots: '12 / 16 Equipos',
        slotsPercent: 75,
        date: 'Mañana, 18:00 hrs',
        stats: 'Emparejamiento por Premier Score'
      }
    },
    {
      id: 'lol_1',
      name: 'League of Legends',
      genre: 'MOBA',
      activePlayers: '41.7K',
      activeTourneysCount: 15,
      coverUrl: 'assets/images/lol.png',
      tournament: {
        title: 'LoL Tier 4 Community Clash',
        level: '⚔️ Intermedio (Hierro a Oro)',
        prize: '$500 USD',
        slots: '28 / 32 Equipos',
        slotsPercent: 87,
        date: 'Sábado, 20:00 hrs',
        stats: 'Coaching voluntario previo'
      }
    },
    {
      id: 'fc24_1',
      name: 'EA Sports FC 24',
      genre: 'Fútbol Simulación',
      activePlayers: '28.4K',
      activeTourneysCount: 7,
      coverUrl: 'assets/images/fc24.jpg',
      tournament: {
        title: 'Liga Comunitaria 1v1',
        level: '🌱 Novatos & Amateurs',
        prize: '$200 USD',
        slots: '24 / 32 Jugadores',
        slotsPercent: 75,
        date: 'Domingo, 17:00 hrs',
        stats: 'Modo Amistoso sin Plantillas Pay2Win'
      }
    },
    {
      id: 'fn_1',
      name: 'Fortnite',
      genre: 'Battle Royale',
      activePlayers: '25.1K',
      activeTourneysCount: 11,
      coverUrl: 'assets/images/fortnite.jpg',
      tournament: {
        title: 'Copa Solos Sin Construcción',
        level: '🌱 Principiantes (Cero Build)',
        prize: '$350 USD',
        slots: '80 / 100 Jugadores',
        slotsPercent: 80,
        date: 'Viernes, 21:00 hrs',
        stats: 'Puntos por eliminación y supervivencia'
      }
    },
    {
      id: 'apex_1',
      name: 'Apex Legends',
      genre: 'Battle Royale',
      activePlayers: '19.8K',
      activeTourneysCount: 6,
      coverUrl: 'assets/images/apex.jpg',
      tournament: {
        title: 'Apex Rookie Squads Trios',
        level: '🌱 Bronce a Oro',
        prize: '$250 USD',
        slots: '18 / 20 Escuadras',
        slotsPercent: 90,
        date: 'Sábado, 19:30 hrs',
        stats: 'Lobbies seguros con moderadores'
      }
    }
  ],

  render() {
    const container = document.getElementById('trendingGamesContainer');
    if (!container) return;

    container.innerHTML = this.games.map(game => `
      <div class="flip-card-wrapper" data-game-id="${game.id}">
        <div class="flip-card-inner">
          
          <!-- CARA FRONTAL: CARÁTULA OFICIAL / PÓSTER -->
          <div class="flip-card-front">
            <div class="card-poster-box">
              <img 
                src="${game.coverUrl}" 
                alt="${game.name} Carátula Oficial" 
                class="card-poster-img"
                loading="lazy"
              />
              <div class="card-poster-gradient"></div>
              
              <!-- Badges flotantes -->
              <div class="card-badge-top-left">
                <span class="live-dot"></span>
                <span>${game.activePlayers}</span>
              </div>
              <div class="card-badge-top-right">${game.genre}</div>
            </div>

            <div class="card-front-content">
              <div>
                <h3 class="card-game-title">${game.name}</h3>
                <p class="card-tourneys-count">
                  <span>🏆</span>
                  <span>${game.activeTourneysCount} torneos activos</span>
                </p>
              </div>

              <div class="card-flip-prompt">
                <span>Ver Info y Torneo</span>
                <span>🔄</span>
              </div>
            </div>
          </div>

          <!-- CARA TRASERA: INFORMACIÓN DEL TORNEO Y ESTADÍSTICAS -->
          <div class="flip-card-back">
            <div class="back-header">
              <span class="back-tag">TORNEO DESTACADO</span>
              <h4 class="back-title">${game.tournament.title}</h4>
            </div>

            <div class="back-stats-grid">
              <div class="stat-line">
                <span class="label">Nivel de Rango:</span>
                <span class="value green">${game.tournament.level}</span>
              </div>
              <div class="stat-line">
                <span class="label">Bolsa de Premios:</span>
                <span class="value highlight">${game.tournament.prize}</span>
              </div>
              <div class="stat-line">
                <span class="label">Horario:</span>
                <span class="value">${game.tournament.date}</span>
              </div>
              
              <div class="slots-progress-box">
                <div class="stat-line">
                  <span class="label">Cupos Ocupados:</span>
                  <span class="value">${game.tournament.slots}</span>
                </div>
                <div class="slots-bar-bg">
                  <div class="slots-bar-fill" style="width: ${game.tournament.slotsPercent}%;"></div>
                </div>
              </div>

              <div class="stat-line">
                <span class="label">Reglas:</span>
                <span class="value" style="font-size: 0.72rem;">${game.tournament.stats}</span>
              </div>
            </div>

            <div class="back-actions">
              <button class="btn-back-register" onclick="FlipCards.handleDirectRegister('${game.name}')">
                <span>🏆 Inscribirme al Torneo</span>
              </button>
              <button class="btn-back-community" onclick="App.navigateTo('comunidades')">
                <span>👥 Ir a Comunidad de ${game.name}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    `).join('');

    this.attachEvents();
  },

  attachEvents() {
    // Soporte para dispositivos móviles / pantallas táctiles: voltear al hacer tap
    const cards = document.querySelectorAll('.flip-card-wrapper');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        // Si el clic fue en un botón interactivo dentro de la cara trasera, no voltear
        if (e.target.closest('button')) return;
        
        // En pantallas táctiles o móviles, alternar clase
        if (window.innerWidth <= 1024) {
          card.classList.toggle('is-flipped');
        }
      });
    });
  },

  handleDirectRegister(gameName) {
    App.showToast(`🎯 Redirigiendo a torneos disponibles para ${gameName}...`);
    App.navigateTo('torneos');
  }
};
