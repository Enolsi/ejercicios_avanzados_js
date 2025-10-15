function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i // Devuelve el índice si hay coincidencia
    }
  }
  return -1 // Devuelve -1 si no lo encuentra
}

const mainCharacters = [
  'Luke',
  'Leia',
  'Han Solo',
  'Chewbacca',
  'Rey',
  'Anakin',
  'Obi-Wan'
]

// Ejemplos de prueba
console.log(findArrayIndex(mainCharacters, 'Leia')) // 👉 1
console.log(findArrayIndex(mainCharacters, 'Han Solo')) // 👉 2
console.log(findArrayIndex(mainCharacters, 'Rey')) // 👉 4
console.log(findArrayIndex(mainCharacters, 'Yoda')) // 👉 -1 (no existe)

//3.2

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i // Devolvemos el índice si coincide
    }
  }
  return -1 // Si no lo encuentra
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text)

  if (index !== -1) {
    array.splice(index, 1) // Elimina 1 elemento en la posición index
  } else {
    console.log(`El elemento "${text}" no se encontró en el array.`)
  }

  return array // Retornamos el array modificado
}

// Array de ejemplo
const mainCharacters = [
  'Luke',
  'Leia',
  'Han Solo',
  'Chewbacca',
  'Rey',
  'Anakin',
  'Obi-Wan'
]

// Ejemplos de prueba
console.log(removeItem(mainCharacters, 'Leia')) // Elimina "Leia"
console.log(removeItem(mainCharacters, 'Chewbacca')) // Elimina "Chewbacca"
console.log(removeItem(mainCharacters, 'Yoda')) // No existe, muestra mensaje
console.log(removeItem(mainCharacters, 'Rey')) // Elimina "Rey"
