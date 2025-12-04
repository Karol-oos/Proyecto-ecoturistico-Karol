// ==============================================
// MÓDULO DE REGISTRO DE ESPECIES - CONSERVAR SOSTENIBLE
// ==============================================

/**
 * Función que actualiza la tabla de especies leyendo los datos del localStorage.
 * Se define en el scope global para ser reutilizada por el formulario de registro 
 * y la función de eliminar.
 */
function actualizarTabla() {
    // Obtener los datos directamente de localStorage
    let especiesRegistradas = JSON.parse(localStorage.getItem('especies')) || [];
    const tablaEspecies = document.getElementById('tablaEspecies');
    
    if (!tablaEspecies) return; // Salir si el elemento no existe

    if (especiesRegistradas.length === 0) {
        tablaEspecies.innerHTML = '<p class="mensaje-vacio">No hay especies registradas aún.</p>';
        
        // Es crucial actualizar los gráficos si la tabla queda vacía
        if (typeof actualizarGraficos === 'function') {
            actualizarGraficos();
        }
        return;
    }
    
    // Ordenar por fecha más reciente primero
    especiesRegistradas.sort((a, b) => new Date(b.fechaCompleta) - new Date(a.fechaCompleta));
    
    // Crear tabla HTML
    let html = `
        <table class="tabla-especies">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Tipo</th>
                    <th>Ubicación</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    especiesRegistradas.forEach(especie => {
        // Determinar color según estado
        let colorEstado = '';
        let textoEstado = '';
        
        switch(especie.estado) {
            case 'estable': 
                colorEstado = '#4caf50';
                textoEstado = 'Estable';
                break;
            case 'vulnerable': 
                colorEstado = '#ff9800';
                textoEstado = 'Vulnerable';
                break;
            case 'en-peligro': 
                colorEstado = '#f44336';
                textoEstado = 'En Peligro';
                break;
        }
        
        // Determinar icono según tipo
        const iconoTipo = especie.tipo === 'flora' ? 'leaf' : 'paw';
        const textoLargoTipo = especie.tipo === 'flora' ? '🌿 Flora' : '🐾 Fauna';
        
        html += `
            <tr>
                <td><i class="fas fa-${iconoTipo}"></i> ${especie.nombre}</td>
                <td>${textoLargoTipo}</td>
                <td><i class="fas fa-map-marker-alt"></i> ${especie.ubicacion}</td>
                <td><span class="estado-badge" style="background: ${colorEstado}">${textoEstado}</span></td>
                <td>${especie.fecha}</td>
                <td>
                    <button onclick="eliminarEspecie(${especie.id})" class="btn-eliminar" title="Eliminar registro">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    tablaEspecies.innerHTML = html;
    
    // Actualizar gráficos después de renderizar la tabla con nuevos datos
    if (typeof actualizarGraficos === 'function') {
        actualizarGraficos();
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('registroEspecie');
    
    // Cargar datos de localStorage para el manejo inicial y los datos de ejemplo
    let especiesRegistradas = JSON.parse(localStorage.getItem('especies')) || [];

    // Opcional: Cargar datos de ejemplo si no hay nada
    if (especiesRegistradas.length === 0) {
        // Datos de ejemplo
        especiesRegistradas = [
            {
                id: 1,
                nombre: "Orquídea Cattleya",
                tipo: "flora",
                ubicacion: "Reserva El Encanto, Antioquia",
                estado: "vulnerable",
                fecha: "15/03/2024",
                fechaCompleta: "2024-03-15T10:30:00Z"
            },
            {
                id: 2,
                nombre: "Oso de Anteojos",
                tipo: "fauna",
                ubicacion: "Parque Nacional Natural Chingaza",
                estado: "en-peligro",
                fecha: "10/03/2024",
                fechaCompleta: "2024-03-10T14:20:00Z"
            },
            {
                id: 3,
                nombre: "Helecho Arborescente",
                tipo: "flora",
                ubicacion: "Selva Amazónica, Putumayo",
                estado: "estable",
                fecha: "05/03/2024",
                fechaCompleta: "2024-03-05T09:15:00Z"
            }
        ];
        localStorage.setItem('especies', JSON.stringify(especiesRegistradas));
    }
    
    // Mostrar especies existentes al cargar (Llamando a la función global)
    actualizarTabla();
    
    // Manejar envío del formulario
    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const especie = {
            id: Date.now(),
            nombre: document.getElementById('nombre').value.trim(),
            tipo: document.getElementById('tipo').value,
            ubicacion: document.getElementById('ubicacion').value.trim(),
            estado: document.getElementById('estado').value,
            fecha: new Date().toLocaleDateString('es-CO'),
            fechaCompleta: new Date().toISOString()
        };
        
        // Validar que todos los campos estén llenos
        if (!especie.nombre || !especie.tipo || !especie.ubicacion || !especie.estado) {
            alert('Por favor, complete todos los campos requeridos.');
            return;
        }
        
        // Obtener lista actual, agregar la nueva, y guardar en localStorage
        let especies = JSON.parse(localStorage.getItem('especies')) || [];
        especies.push(especie);
        
        // Guardar en localStorage
        localStorage.setItem('especies', JSON.stringify(especies));
        
        // Actualizar la tabla (y los gráficos dentro de esta función)
        actualizarTabla();
        
        // Limpiar formulario
        formulario.reset();
        
        // Mensaje de éxito (usando alert simple si no hay SweetAlert)
        alert('¡Especie registrada exitosamente!');
    });
});

/**
 * Función global para eliminar un registro de especie.
 * @param {number} id - El ID de la especie a eliminar.
 */
function eliminarEspecie(id) {
    if (confirm('¿Está seguro de eliminar este registro?')) {
        let especiesRegistradas = JSON.parse(localStorage.getItem('especies')) || [];
        // Filtrar la lista, manteniendo solo las especies cuyo ID no coincida con el que se quiere eliminar
        especiesRegistradas = especiesRegistradas.filter(especie => especie.id !== id);
        
        // Guardar la nueva lista en localStorage
        localStorage.setItem('especies', JSON.stringify(especiesRegistradas));
        
        // === CORRECCIÓN: Llamar a la función unificada para actualizar la tabla y gráficos ===
        actualizarTabla();
        
        alert('Registro eliminado correctamente.');
    }
}

// ==============================================
// CONSOLA DE VERIFICACIÓN
// ==============================================

// Esta función te ayuda a verificar que todo funcione
function verificarInstalacion() {
    console.log('=== VERIFICACIÓN DEL SISTEMA ===');
    console.log('1. Sistema de registro de especies: ✅ CARGADO');
    console.log('2. localStorage disponible: ' + (typeof localStorage !== 'undefined' ? '✅ SÍ' : '❌ NO'));
    console.log('3. Especies registradas: ' + (JSON.parse(localStorage.getItem('especies')) || []).length + ' registros');
    console.log('4. Chart.js cargado: ' + (typeof Chart !== 'undefined' ? '✅ SÍ' : '❌ NO'));
    console.log('5. Función actualizarGraficos disponible: ' + (typeof actualizarGraficos === 'function' ? '✅ SÍ' : '❌ NO (Asegúrate de cargar graficos.js)'));
    console.log('=== VERIFICACIÓN COMPLETADA ===');
}

// Ejecutar verificación al cargar
setTimeout(verificarInstalacion, 1000);