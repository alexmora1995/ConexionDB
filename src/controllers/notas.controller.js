// Importa el servicio de notas (donde está la lógica de negocio)
const notasService = require('../services/notas.service');

// Función auxiliar para validar que un texto sea válido:
// - Debe ser string
// - No debe estar vacío
function esTextoValido(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

// Función auxiliar para validar y convertir un ID:
// - Debe ser número entero positivo
// - Si no es válido, retorna null
function parsearId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Controlador para crear una nueva nota
async function crearNota(req, res, next) {
  try {
    // Extrae datos del body de la petición
    const { nombre, descripcion } = req.body;

    // Validación de campos obligatorios
    if (!esTextoValido(nombre) || !esTextoValido(descripcion)) {
      return res.status(400).json({
        mensaje: 'nombre y descripcion son obligatorios',
      });
    }

    // Llama al servicio para crear la nota
    const nota = await notasService.crearNota({
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
    });

    // Log para verificar en consola (debug)
    console.log('Nota guardada con exito:', nota.id);

    // Redirige al inicio (útil si viene de un formulario HTML)
    return res.redirect('/');
  } catch (error) {
    // Pasa el error al middleware global
    return next(error);
  }
}

// Controlador para obtener todas las notas
async function obtenerNotas(req, res, next) {
  try {
    // Llama al servicio para listar notas
    const notas = await notasService.listarNotas();

    // Responde con las notas en formato JSON
    return res.status(200).json(notas);
  } catch (error) {
    return next(error);
  }
}

// Controlador para editar una nota existente
async function editarNota(req, res, next) {
  try {
    // Extrae datos del body
    const { id, nombre, descripcion } = req.body;

    // Valida y convierte el ID
    const notaId = parsearId(id);

    // Validación de datos obligatorios
    if (!notaId || !esTextoValido(nombre) || !esTextoValido(descripcion)) {
      return res.status(400).json({
        mensaje: 'id, nombre y descripcion son obligatorios',
      });
    }

    // Llama al servicio para actualizar la nota
    const resultado = await notasService.actualizarNota({
      id: notaId,
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
    });

    // Si no se actualizó ninguna fila, la nota no existe
    if (resultado.actualizadas === 0) {
      return res.status(404).json({
        mensaje: 'Nota no encontrada',
      });
    }

    // Redirige al inicio (flujo típico de formulario)
    return res.redirect('/');
  } catch (error) {
    return next(error);
  }
}

// Exporta los controladores para ser usados en las rutas
module.exports = {
  crearNota,
  obtenerNotas,
  editarNota,
};