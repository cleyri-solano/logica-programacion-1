# Análisis y Ordenamiento de 3 Números

Este es un programa sencillo desarrollado en JavaScript que interactúa con el usuario a través del navegador para analizar y clasificar tres números ingresados.

## Características del Proyecto

- Solicita al usuario tres números utilizando la función `prompt`.
- Convierte los datos ingresados a tipo `Number` y valida que sean números válidos (evitando errores con letras o campos vacíos mediante `isNaN`).
- Evalúa si los tres números son exactamente iguales y muestra un mensaje específico si es el caso.
- Identifica y extrae el número **mayor**, el **menor** y el del **centro**.
- Ordena los números de manera **ascendente** y **descendente** utilizando el método `.sort()` combinado con el **spread operator (`[...]`)** para realizar clonaciones seguras y evitar la mutación del arreglo original.
- Muestra todos los resultados dinámicamente en el DOM (en formato de texto plano).

## Tecnologías Utilizadas

- **HTML5:** Estructura básica de la página.
- **JavaScript (Vanilla):** Lógica matemática, validaciones y manipulación del DOM.

## Estructura de Archivos

El proyecto consta de dos archivos principales para mantener separada la estructura de la lógica:

- `index.html`: Contiene el esqueleto de la página y el contenedor principal (`<div id="resultado">`).
- `script.js`: Contiene toda la lógica de programación y se encarga de mostrar los resultados en la página.

## Cómo ejecutar el proyecto

1. Descarga o clona este repositorio en tu computadora.
2. Asegúrate de que los archivos `index.html` y `script.js` estén en la misma carpeta.
3. Haz doble clic en el archivo `index.html` para abrirlo en tu navegador web de preferencia.
4. Sigue las instrucciones de las ventanas emergentes (prompts) e ingresa los tres números.
5. El resultado del análisis aparecerá inmediatamente en la pantalla.