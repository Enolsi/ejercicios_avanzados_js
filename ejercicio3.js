const users = [
  {
    name: 'Alberto',
    favoritesSounds: {
      waves: { format: 'mp3', volume: 50 },
      rain: { format: 'ogg', volume: 60 },
      firecamp: { format: 'mp3', volume: 80 }
    }
  },
  {
    name: 'Antonio',
    favoritesSounds: {
      waves: { format: 'mp3', volume: 30 },
      shower: { format: 'ogg', volume: 55 },
      train: { format: 'mp3', volume: 60 }
    }
  },
  {
    name: 'Santiago',
    favoritesSounds: {
      shower: { format: 'mp3', volume: 50 },
      train: { format: 'ogg', volume: 60 },
      firecamp: { format: 'mp3', volume: 80 }
    }
  },
  {
    name: 'Laura',
    favoritesSounds: {
      waves: { format: 'mp3', volume: 67 },
      wind: { format: 'ogg', volume: 35 },
      firecamp: { format: 'mp3', volume: 60 }
    }
  }
]

// Objeto para guardar el conteo de sonidos
const soundCounts = {}

for (const user of users) {
  for (const sound in user.favoritesSounds) {
    // Si el sonido ya existe en el objeto, aumentamos su conteo
    if (soundCounts[sound]) {
      soundCounts[sound]++
    } else {
      // Si no existe, lo inicializamos en 1
      soundCounts[sound] = 1
    }
  }
}

console.log('Veces que cada sonido ha sido marcado como favorito:')
console.log(soundCounts)
