// transformaciones/camara_a_imagen.js

// Genera la matriz de Proyección en Perspectiva
// fov: Ángulo de visión en radianes
// aspect: Relación de aspecto (ancho / alto del canvas)
// near: Plano de recorte cercano
// far: Plano de recorte lejano
function crearMatrizPerspectiva(fov, aspect, near, far) {
    const f = 1.0 / Math.tan(fov / 2);
    const rangoZ = near - far;

    return [
        [f / aspect, 0, 0, 0],
        [0, f, 0, 0],
        [0, 0, (far + near) / rangoZ, (2 * far * near) / rangoZ],
        [0, 0, -1, 0] // El -1 es clave para la división de perspectiva
    ];
}