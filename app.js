// Pedir valores al usuario
let a = parseFloat(prompt("Ingresa el valor de a:"));
let b = parseFloat(prompt("Ingresa el valor de b:"));
let c = parseFloat(prompt("Ingresa el valor de c:"));

// Función para calcular el discriminante
function discriminante(a, b, c) {
    return Math.pow(b, 2) - 4 * a * c;
}

let d = discriminante(a, b, c);
let mensaje = "";

if (d > 0) {
    // Dos soluciones reales
    let x1 = (-b + Math.sqrt(d)) / (2 * a);
    let x2 = (-b - Math.sqrt(d)) / (2 * a);

    mensaje = `
        Dos soluciones reales:<br>
        x1 = ${x1}<br>
        x2 = ${x2}
    `;

    window.alert(`Dos soluciones reales:\nx1 = ${x1}\nx2 = ${x2}`);
    console.log("Dos soluciones reales:", x1, x2);

} else if (d === 0) {
    // Una única solución
    let x = -b / (2 * a);

    mensaje = `Una única solución real:<br>x = ${x}`;

    window.alert(`Una única solución real:\nx = ${x}`);
    console.log("Una única solución real:", x);

} else {
    // No existen soluciones reales
    mensaje = "El discriminante es negativo. No existen soluciones reales.";

    window.alert("No existen soluciones reales.");
    console.log("No existen soluciones reales.");
}

// Mostrar en el HTML
document.getElementById("resultado").innerHTML = mensaje;
