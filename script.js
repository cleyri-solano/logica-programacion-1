// Solicitamos los 3 números y los convertimos a tipo Number
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

const resultadoDiv = document.getElementById("resultado");

// Verificamos que los valores ingresados sean números válidos
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    resultadoDiv.innerHTML = "<p>Error: Recarga e ingresa solo números.</p>";
} else {
    // Guardamos los valores originales para mostrarlos al final
    let ingresados = `${num1}, ${num2}, ${num3}`;

    // Comprobamos si los tres números son exactamente iguales
    if (num1 === num2 && num2 === num3) {
        resultadoDiv.innerHTML = `
            <p>Números ingresados: ${ingresados}</p>
            <p>Los números son iguales: ${num1}</p>
        `;
    } else {
        // Agrupamos los números en un arreglo para facilitar el ordenamiento
        let numeros = [num1, num2, num3];
        
        // Clonamos el arreglo con [...] para no mutar el original al usar sort()
        let ascendente = [...numeros].sort((a, b) => a - b);
        let descendente = [...numeros].sort((a, b) => b - a);

        // Obtenemos los valores basándonos en sus posiciones ya ordenadas
        let menor = ascendente[0];
        let centro = ascendente[1];
        let mayor = ascendente[2];

        // Mostramos los resultados en el DOM con el formato solicitado
        resultadoDiv.innerHTML = `
            <p>Números ingresados: ${ingresados}</p>
            <br>
            <p>Mayor: ${mayor}</p>
            <p>Centro: ${centro}</p>
            <p>Menor: ${menor}</p>
            <br>
            <p>De mayor a menor: ${descendente.join(", ")}</p>
            <p>De menor a mayor: ${ascendente.join(", ")}</p>
        `;
    }
}