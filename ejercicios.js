// Ejercicio 1
alert("un mensaje");

// Ejercicio 2
document.write("<p>Ejercicio 2: Hello World</p>");

// Ejercicio 3
document.write("<p>Ejercicio 3: " + (3 + 5) + "</p>");

// Ejercicio 4
let nombreUsuario = prompt("Ejercicio 4 - ¿Cuál es tu nombre?");
document.write("<p>Ejercicio 4: Hola " + nombreUsuario + "</p>");

// Ejercicio 5
let numero1 = parseInt(prompt("Ejercicio 5 - Ingresa el primer número"));
let numero2 = parseInt(prompt("Ingresa el segundo número"));
document.write("<p>Ejercicio 5: La suma es: " + (numero1 + numero2) + "</p>");

// Ejercicio 6
let num1 = parseInt(prompt("Ejercicio 6 - Ingresa el primer número"));
let num2 = parseInt(prompt("Ingresa el segundo número"));
let mensaje6 = (num1 > num2) ? `El ${num1} es el número más grande` :
(num2 > num1) ? `El ${num2} es el número más grande` :
"Ambos números son iguales";
document.write("<p>Ejercicio 6: " + mensaje6 + "</p>");

// Ejercicio 7
let a = parseInt(prompt("Ejercicio 7 - Ingresa el primer número"));
let b = parseInt(prompt("Ingresa el segundo número"));
let c = parseInt(prompt("Ingresa el tercer número"));
let mayor = Math.max(a, b, c);
document.write("<p>Ejercicio 7: El " + mayor + " es el número más grande</p>");

// Ejercicio 8
let numero8 = parseInt(prompt("Ejercicio 8 - Ingresa un número"));
let mensaje8 = (numero8 % 2 === 0) ? `El ${numero8} es divisible por 2.` : `El ${numero8} no es divisible por 2.`;
document.write("<p>Ejercicio 8: " + mensaje8 + "</p>");

// Ejercicio 9
let frase = prompt("Ejercicio 9 - Escribe una frase");
let vocales = "";
for (let i = 0; i < frase.length; i++) {
  let letra = frase.charAt(i).toLowerCase();
  if ("aeiou".includes(letra)) vocales += letra;
}
document.write("<p>Ejercicio 9: Vocales encontradas: " + vocales + "</p>");

// Ejercicio 10
let numero10 = parseInt(prompt("Ejercicio 10 - Ingresa un número"));
let mensaje10 = "";
if (numero10 % 2 === 0) {
  mensaje10 = `El ${numero10} es divisible por 2.`;
} else if (numero10 % 3 === 0) {
  mensaje10 = `El ${numero10} es divisible por 3.`;
} else if (numero10 % 5 === 0) {
  mensaje10 = `El ${numero10} es divisible por 5.`;
} else if (numero10 % 7 === 0) {
  mensaje10 = `El ${numero10} es divisible por 7.`;
} else {
  mensaje10 = `El ${numero10} no es divisible por 2, 3, 5 ni 7.`;
}
document.write("<p>Ejercicio 10: " + mensaje10 + "</p>");

// Ejercicio 11
let numero11 = parseInt(prompt("Ejercicio 11 - Ingresa un número"));
let divisibles = [];
if (numero11 % 2 === 0) divisibles.push("2");
if (numero11 % 3 === 0) divisibles.push("3");
if (numero11 % 5 === 0) divisibles.push("5");
if (numero11 % 7 === 0) divisibles.push("7");

let mensaje11 = "";
if (divisibles.length > 0) {
  mensaje11 = `El ${numero11} es divisible por ${divisibles.map(d => "por " + d).join(", ").replace(/, (?=[^,]*$)/, " y ")}.`;
} else {
  mensaje11 = `El ${numero11} no es divisible por 2, 3, 5 ni 7.`;
}
document.write("<p>Ejercicio 11: " + mensaje11 + "</p>");