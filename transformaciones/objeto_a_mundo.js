// transformaciones/objeto_a_mundo.js

// 1. Genera matriz de Escala (S)
function crearMatrizEscala(sx, sy, sz) {
    return [
        [sx,  0,  0,  0],
        [ 0, sy,  0,  0],
        [ 0,  0, sz,  0],
        [ 0,  0,  0,  1]
    ];
}

// 2. Genera matriz de Rotación en X (R) - El ángulo debe entrar en radianes
function crearMatrizRotacionX(angulo) {
    const c = Math.cos(angulo);
    const s = Math.sin(angulo);
    return [
        [1,  0,  0,  0],
        [0,  c, -s,  0],
        [0,  s,  c,  0],
        [0,  0,  0,  1]
    ];
}

// 3. Genera matriz de Rotación en Y (R)
function crearMatrizRotacionY(angulo) {
    const c = Math.cos(angulo);
    const s = Math.sin(angulo);
    return [
        [ c,  0,  s,  0],
        [ 0,  1,  0,  0],
        [-s,  0,  c,  0],
        [ 0,  0,  0,  1]
    ];
}

// 4. Genera matriz de Traslación (T)
function crearMatrizTraslacion(tx, ty, tz) {
    return [
        [1, 0, 0, tx],
        [0, 1, 0, ty],
        [0, 0, 1, tz],
        [0, 0, 0,  1]
    ];
}

// Función genérica para multiplicar una matriz 4x4 por un vector 3D
function multiplicarMatrizPorVector(matriz, vector) {
    const x = vector.x;
    const y = vector.y;
    const z = vector.z;
    const w = 1; // Coordenada homogénea necesaria para la traslación

    return {
        x: x * matriz[0][0] + y * matriz[0][1] + z * matriz[0][2] + w * matriz[0][3],
        y: x * matriz[1][0] + y * matriz[1][1] + z * matriz[1][2] + w * matriz[1][3],
        z: x * matriz[2][0] + y * matriz[2][1] + z * matriz[2][2] + w * matriz[2][3]
    };
}