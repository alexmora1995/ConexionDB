// Función para cargar las notas desde el servidor
async function cargarNotas() {
    try {
        // Realiza una solicitud GET a la ruta '/notas' para obtener las notas
        const response = await fetch("/notas");

        // Convierte la respuesta a formato JSON
        const notas = await response.json();

        // Selecciona el div donde se mostrarán las notas en el HTML
        const notasDiv = document.getElementById("notas");

        // Limpia el contenido anterior del div
        notasDiv.innerHTML = "";

        // Itera sobre cada objeto 'nota' en el arreglo de notas y lo agrega al div
        notas.forEach((nota) => {
            // Añade el HTML de cada nota con su nombre y descripción
            notasDiv.innerHTML += `
                       <tr>
                           <h3>${nota.nombre}</h3>
                           <p>${nota.descripcion}</p>
                            <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" 
                            onclick='cargarDatosEnFormulario(${JSON.stringify(nota)})'>Editar</button>

                           <hr>
                       </tr>
                   `;
        });
    } catch (error) {
        // Muestra un error en la consola si ocurre un problema al cargar las notas
        console.error("Error al cargar las notas:", error);
    }
}

// Ejecuta la función cargarNotas cuando la página termina de cargarse
window.onload = cargarNotas;
