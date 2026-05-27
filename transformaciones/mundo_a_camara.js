// transformaciones/mundo_a_camara.js

// Genera la matriz de Vista (View Matrix)
// Recibe la posición donde queremos poner nuestra cámara en el mundo 3D
function crearMatrizCamara(camaraX, camaraY, camaraZ) {
    // La matriz de vista básica es la inversa de la posición de la cámara.
    // Al restar la posición de la cámara, "empujamos" el mundo en la dirección opuesta.
    return [
        [1, 0, 0, -camaraX],
        [0, 1, 0, -camaraY],
        [0, 0, 1, -camaraZ],
        [0, 0, 0,        1]
    ];
}