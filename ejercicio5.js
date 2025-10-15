function rollDice(faces) {
  const result = Math.floor(Math.random() * faces) + 1
  return result
}

// Ejemplos de prueba
console.log('Tirada de un dado de 6 caras:', rollDice(6))
console.log('Tirada de un dado de 10 caras:', rollDice(10))
console.log('Tirada de un dado de 20 caras:', rollDice(20))
