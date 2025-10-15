const fantasticFour = [
  'La antorcha humana',
  'Mr. Fantástico',
  'La mujer invisible',
  'La cosa'
]

function swap(array, index1, index2) {
  const temp = array[index1] // Guardamos el primer valor
  array[index1] = array[index2] // Sustituimos el primero por el segundo
  array[index2] = temp // Ponemos el valor guardado en la segunda posición
  return array // Retornamos el array modificado
}

// Ejemplos de prueba
console.log(swap(fantasticFour, 0, 1)) // Intercambia "La antorcha humana" con "Mr. Fantástico"
console.log(swap(fantasticFour, 2, 3)) // Intercambia "La mujer invisible" con "La cosa"
