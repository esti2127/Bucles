//Ejercicio 5

let numero=Number(prompt("Escribe un número: "));

function numeroFactorial () {
  let factorial = 1;
  for (i=1; i <= numero; i++) {
    factorial = factorial*i;
    
  }
  console.log("El factorial de " + numero + " es " + factorial);
}

numeroFactorial()