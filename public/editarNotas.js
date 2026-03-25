function cargarDatosEnFormulario(nota) {
    document.getElementById('editarId').value = nota.id;
    document.getElementById('editarNombre').value = nota.nombre;
    document.getElementById('editarDescripcion').value = nota.descripcion;
}
