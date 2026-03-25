// Importa la conexión a la base de datos
// Este módulo se encarga de ejecutar consultas SQL (MySQL u otro motor)
const db = require('../config/database');

// Función para crear una nueva nota en la base de datos
async function crearNota({ nombre, descripcion }) {

  // Consulta SQL parametrizada (evita inyección SQL)
  const sql = 'INSERT INTO notas (nombre, descripcion) VALUES (?, ?)';

  // Ejecuta la consulta enviando los valores como parámetros
  const [result] = await db.execute(sql, [nombre, descripcion]);

  // Retorna el objeto creado con el ID generado por la BD
  return {
    id: result.insertId,
    nombre,
    descripcion,
  };
}
// Función para obtener todas las notas
async function listarNotas() {

  // Consulta SQL para traer todas las notas
  const sql = 'SELECT id, nombre, descripcion FROM notas';

  // Ejecuta la consulta
  const [rows] = await db.execute(sql);

  // Retorna las filas obtenidas
  return rows;
}
// Función para actualizar una nota existente
async function actualizarNota({ id, nombre, descripcion }) {

  // Consulta SQL para actualizar los datos de la nota
  const sql = 'UPDATE notas SET nombre = ?, descripcion = ? WHERE id = ?';

  // Ejecuta la consulta con los valores correspondientes
  const [result] = await db.execute(sql, [nombre, descripcion, id]);

  // Retorna cuántas filas fueron afectadas (útil para validar si existe la nota)
  return {
    actualizadas: result.affectedRows,
  };
}

// Exporta las funciones del servicio
// Estas serán usadas por los controladores
module.exports = {
  crearNota,
  listarNotas,
  actualizarNota,
};