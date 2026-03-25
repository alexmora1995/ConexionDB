// Importa la configuración principal de la aplicación Express
// (middlewares, rutas, configuración general)
const app = require('./src/app'); 

// Define el puerto del servidor:
// - Usa el puerto definido en variables de entorno (producción)
// - Si no existe, usa el puerto 3000 (desarrollo)
const PORT = Number(process.env.PORT) || 3000;

// Inicia el servidor y lo pone a escuchar en el puerto definido
app.listen(PORT, () => {
  // Callback que se ejecuta cuando el servidor arranca correctamente
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});