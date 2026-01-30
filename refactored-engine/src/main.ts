import { GameEngine } from './game/GameEngine'

console.log('main.ts loaded!')

const game = new GameEngine()

console.log('GameEngine instantiated')

// Make game instance globally available for UI functions
(window as any).gameInstance = game

// Expose UI functions globally
(window as any).closeLoreEntry = () => {
  const entry = document.getElementById('lore-entry')
  if (entry) {
    entry.classList.remove('active')
  }
  game.resumeGame()
}

// Start the game
console.log('Calling game.start()')
game.start()
