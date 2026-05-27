// rasterizador/rasterizador_plano.js

// Calcula el vector perpendicular (normal) de un triángulo usando Producto Cruz
function calcularNormalCara(p1, p2, p3) {
    const u = { x: p2.x - p1.x, y: p2.y - p1.y, z: p2.z - p1.z };
    const v = { x: p3.x - p1.x, y: p3.y - p1.y, z: p3.z - p1.z };

    const normal = {
        x: (u.y * v.z) - (u.z * v.y),
        y: (u.z * v.x) - (u.x * v.z),
        z: (u.x * v.y) - (u.y * v.x)
    };

    // Normalizamos el vector (hacer que su longitud sea 1)
    const longitud = Math.sqrt(normal.x * normal.x + normal.y * normal.y + normal.z * normal.z);
    if (longitud === 0) return { x: 0, y: 0, z: 0 };
    
    return { x: normal.x / longitud, y: normal.y / longitud, z: normal.z / longitud };
}

// Producto punto para saber cuánta luz recibe la cara
function calcularIluminacionPlana(normal, luzDir) {
    const productoPunto = (normal.x * luzDir.x) + (normal.y * luzDir.y) + (normal.z * luzDir.z);
    // Limitamos la luz entre 0.2 (sombra ambiental) y 1 (luz directa)
    return Math.max(0.2, Math.min(1.0, productoPunto));
}

// La función principal de rasterizado
function rasterizarTrianguloPlano(ctx, p1, p2, p3, luzDir, colorBase) {
    // 1. Calculamos la normal del triángulo en el espacio 3D
    const normal = calcularNormalCara(p1, p2, p3);

    // 2. BACKFACE CULLING: Si el triángulo apunta hacia atrás, no lo dibujamos (ahorra memoria)
    if (normal.z < 0) return;

    // 3. Calculamos la intensidad de la luz
    const intensidad = calcularIluminacionPlana(normal, luzDir);

    // 4. Aplicamos la luz al color (Color verde de tu botella original)
    const r = Math.floor(colorBase.r * intensidad);
    const g = Math.floor(colorBase.g * intensidad);
    const b = Math.floor(colorBase.b * intensidad);

    // 5. Rellenamos los pixeles en el Canvas
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.beginPath();
    ctx.moveTo(p1.xPantalla, p1.yPantalla);
    ctx.lineTo(p2.xPantalla, p2.yPantalla);
    ctx.lineTo(p3.xPantalla, p3.yPantalla);
    ctx.closePath();
    ctx.fill();

    // Dibujamos el contorno para que el estilo low-poly se vea bien marcado
    ctx.strokeStyle = `rgb(${r - 20}, ${g - 20}, ${b - 20})`;
    ctx.lineWidth = 1;
    ctx.stroke();
}