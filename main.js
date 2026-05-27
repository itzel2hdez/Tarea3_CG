// Estructura para guardar nuestra botella
const modeloBotella = {
    vertices: [],
    normales: [],
    caras: []
};

// Función asíncrona para leer el archivo .obj
async function cargarOBJ(rutaArchivo) {
    try {
        const respuesta = await fetch(rutaArchivo);
        const texto = await respuesta.text();
        
        const lineas = texto.split('\n');
        
        for (let i = 0; i < lineas.length; i++) {
            // Limpiamos los espacios en blanco extra
            const partes = lineas[i].trim().split(/\s+/);
            const tipo = partes[0];
            
            if (tipo === 'v') {
                // Guardamos las coordenadas X, Y, Z del vértice
                modeloBotella.vertices.push({
                    x: parseFloat(partes[1]),
                    y: parseFloat(partes[2]),
                    z: parseFloat(partes[3])
                });
            } else if (tipo === 'vn') {
                // Guardamos el vector normal (para la iluminación plana después)
                modeloBotella.normales.push({
                    x: parseFloat(partes[1]),
                    y: parseFloat(partes[2]),
                    z: parseFloat(partes[3])
                });
            } else if (tipo === 'f') {
                // Las caras tienen el formato v/vt/vn (vértice/textura/normal)
                // Nos interesa separar el primer numerito de cada bloque
                const v1 = partes[1].split('/')[0] - 1; // Restamos 1 porque los arrays en JS empiezan en 0
                const v2 = partes[2].split('/')[0] - 1;
                const v3 = partes[3].split('/')[0] - 1;
                
                modeloBotella.caras.push([v1, v2, v3]);
            }
        }
        
        console.log("¡Botella cargada con éxito!");
        console.log(`Vértices totales: ${modeloBotella.vertices.length}`);
        console.log(`Triángulos totales: ${modeloBotella.caras.length}`);

        dibujarEscena();

    } catch (error) {
        
        console.error("Error al cargar el OBJ:", error);
    }
}

// Mandamos a llamar la función
cargarOBJ('modelo/botella.obj');


// Función para multiplicar matriz 4x4 por un vector 3D (incluyendo W)
function multiplicarMatrizVectorCompleto(matriz, vector) {
    const x = vector.x;
    const y = vector.y;
    const z = vector.z;
    const w = vector.w !== undefined ? vector.w : 1;

    return {
        x: x * matriz[0][0] + y * matriz[0][1] + z * matriz[0][2] + w * matriz[0][3],
        y: x * matriz[1][0] + y * matriz[1][1] + z * matriz[1][2] + w * matriz[1][3],
        z: x * matriz[2][0] + y * matriz[2][1] + z * matriz[2][2] + w * matriz[2][3],
        w: x * matriz[3][0] + y * matriz[3][1] + z * matriz[3][2] + w * matriz[3][3]
    };
}


function dibujarEscena() {
    const canvas = document.getElementById('lienzo3D');
    const ctx = canvas.getContext('2d');

    // Fondo gris oscuro para que el verde resalte
    ctx.fillStyle = '#222222';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const centroX = canvas.width / 2;
    const centroY = canvas.height / 2;

    // Leemos los valores directamente de los controles del HTML
    // Multiplicamos por (Math.PI / 180) para convertir los grados del HTML a radianes
    const rotX = document.getElementById('rotX').value * (Math.PI / 180);
    const rotY = document.getElementById('rotY').value * (Math.PI / 180);
    const escala = parseFloat(document.getElementById('escala').value);

    const matEscala = crearMatrizEscala(escala, escala, escala);
    const matRotX = crearMatrizRotacionX(rotX);
    const matRotY = crearMatrizRotacionY(rotY);
    const matCamara = crearMatrizCamara(0, 0, 5); 
    const matPerspectiva = crearMatrizPerspectiva(Math.PI / 3, canvas.width / canvas.height, 0.1, 100);

    // Definimos una luz direccional viniendo desde arriba y la derecha
    const luzDireccion = { x: 0.5, y: 0.5, z: 1.0 }; 
    const colorBotella = { r: 46, g: 139, b: 87 }; // Verde botella

    // Función auxiliar para pasar un vértice por todo el pipeline
    function procesarVertice(vOriginal) {
        let v = multiplicarMatrizVectorCompleto(matEscala, vOriginal);
        v = multiplicarMatrizVectorCompleto(matRotX, v);
        v = multiplicarMatrizVectorCompleto(matRotY, v);
        v = multiplicarMatrizVectorCompleto(matCamara, v);
        
        // Guardamos las coordenadas 3D para calcular la luz antes de aplastarlo
        const v3D = { x: v.x, y: v.y, z: v.z };

        v = multiplicarMatrizVectorCompleto(matPerspectiva, v);

        if (v.w !== 0) {
            v.x /= v.w; v.y /= v.w; v.z /= v.w;
        }

        v.xPantalla = centroX + (v.x * centroX);
        v.yPantalla = centroY - (v.y * centroY);

        return { x: v3D.x, y: v3D.y, z: v3D.z, xPantalla: v.xPantalla, yPantalla: v.yPantalla };
    }

    // AHORA RECORREMOS CARAS (TRIÁNGULOS), NO SÓLO VÉRTICES
    for (let i = 0; i < modeloBotella.caras.length; i++) {
        const cara = modeloBotella.caras[i];
        
        // Obtenemos los 3 vértices que forman este triángulo
        const v1 = procesarVertice(modeloBotella.vertices[cara[0]]);
        const v2 = procesarVertice(modeloBotella.vertices[cara[1]]);
        const v3 = procesarVertice(modeloBotella.vertices[cara[2]]);

        // ¡Mandamos a rasterizar!
        rasterizarTrianguloPlano(ctx, v1, v2, v3, luzDireccion, colorBotella);
    }
}

// Escuchamos cuando el usuario mueve las barras y redibujamos
document.getElementById('rotX').addEventListener('input', dibujarEscena);
document.getElementById('rotY').addEventListener('input', dibujarEscena);
document.getElementById('escala').addEventListener('input', dibujarEscena);