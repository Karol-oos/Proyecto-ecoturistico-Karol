// ==============================================
// graficos.js - Módulo de gráficos para Conservar Sostenible
// GA7-220501096-AA3-EV01
// ==============================================

console.log("📊 graficos.js - Iniciando carga...");

// Variables para almacenar los gráficos
let graficoTipos = null;
let graficoEstados = null;

/**
 * Función principal para actualizar gráficos
 * Se llama desde script.js después de agregar/eliminar especies
 */
function actualizarGraficos() {
    console.log("🔄 actualizarGraficos() ejecutada");
    
    // 1. Verificar si Chart.js está disponible
    if (typeof Chart === 'undefined') {
        console.error("❌ ERROR: Chart.js no está cargado");
        console.log("💡 SOLUCIÓN: Agrega esto en tu index.html:");
        console.log('<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>');
        return false;
    }
    
    // 2. Obtener datos del localStorage
    const especies = JSON.parse(localStorage.getItem('especies')) || [];
    console.log(`📈 Datos encontrados: ${especies.length} especies`);
    
    // 3. Si no hay datos, ocultar sección
    if (especies.length === 0) {
        console.log("ℹ️ No hay datos para mostrar gráficos");
        const seccion = document.getElementById('seccionGraficos');
        if (seccion) seccion.style.display = 'none';
        return false;
    }
    
    // 4. Crear o mostrar la sección de gráficos
    crearSeccionGraficos();
    
    // 5. Generar los gráficos
    generarGraficoTipos(especies);
    generarGraficoEstados(especies);
    
    console.log("✅ Gráficos generados correctamente");
    return true;
}

/**
 * Crea o muestra la sección de gráficos
 */
function crearSeccionGraficos() {
    console.log("🛠 Creando sección de gráficos...");
    
    let seccion = document.getElementById('seccionGraficos');
    
    // Si la sección no existe, crearla
    if (!seccion) {
        console.log("📝 Creando nueva sección de gráficos");
        seccion = document.createElement('section');
        seccion.id = 'seccionGraficos';
        seccion.className = 'graficos';
        seccion.innerHTML = `
            <h3><i class="fas fa-chart-bar"></i> Estadísticas del Sistema</h3>
            <div class="contenedor-graficos">
                <div class="grafico-item">
                    <h4><i class="fas fa-seedling"></i> Distribución por Tipo</h4>
                    <div class="canvas-wrapper">
                        <canvas id="graficoTipos"></canvas>
                    </div>
                    <p class="grafico-desc">Proporción de especies de Flora vs Fauna</p>
                </div>
                <div class="grafico-item">
                    <h4><i class="fas fa-heartbeat"></i> Estado de Conservación</h4>
                    <div class="canvas-wrapper">
                        <canvas id="graficoEstados"></canvas>
                    </div>
                    <p class="grafico-desc">Nivel de riesgo de las especies registradas</p>
                </div>
            </div>
            <div class="resumen-estadistico">
                <p><i class="fas fa-info-circle"></i> Los gráficos se actualizan automáticamente al agregar nuevas especies</p>
            </div>
        `;
        
        // Insertar antes del footer
        const footer = document.querySelector('footer');
        if (footer) {
            footer.parentNode.insertBefore(seccion, footer);
        } else {
            // Si no hay footer, agregar al final del body
            document.body.appendChild(seccion);
        }
    }
    
    // Mostrar la sección
    seccion.style.display = 'block';
    console.log("✅ Sección de gráficos lista");
}

/**
 * Genera el gráfico de distribución por tipo (Flora/Fauna)
 */
function generarGraficoTipos(especies) {
    console.log("📊 Generando gráfico de tipos...");
    
    const canvas = document.getElementById('graficoTipos');
    if (!canvas) {
        console.error("❌ No se encontró el canvas #graficoTipos");
        return;
    }
    
    // Calcular datos
    const flora = especies.filter(e => e.tipo === 'flora').length;
    const fauna = especies.filter(e => e.tipo === 'fauna').length;
    const total = flora + fauna;
    
    console.log(`🌿 Flora: ${flora}, 🐾 Fauna: ${fauna}, Total: ${total}`);
    
    // Destruir gráfico anterior si existe
    if (graficoTipos) {
        graficoTipos.destroy();
    }
    
    // Crear nuevo gráfico
    const ctx = canvas.getContext('2d');
    graficoTipos = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [`Flora (${flora})`, `Fauna (${fauna})`],
            datasets: [{
                data: [flora, fauna],
                backgroundColor: [
                    'rgba(76, 175, 80, 0.8)',  // Verde para flora
                    'rgba(33, 150, 243, 0.8)'   // Azul para fauna
                ],
                borderColor: [
                    'rgba(76, 175, 80, 1)',
                    'rgba(33, 150, 243, 1)'
                ],
                borderWidth: 2,
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} especies (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '65%'
        }
    });
    
    console.log("✅ Gráfico de tipos generado");
}

/**
 * Genera el gráfico de estados de conservación
 */
function generarGraficoEstados(especies) {
    console.log("📊 Generando gráfico de estados...");
    
    const canvas = document.getElementById('graficoEstados');
    if (!canvas) {
        console.error("❌ No se encontró el canvas #graficoEstados");
        return;
    }
    
    // Calcular datos
    const estable = especies.filter(e => e.estado === 'estable').length;
    const vulnerable = especies.filter(e => e.estado === 'vulnerable').length;
    const peligro = especies.filter(e => e.estado === 'en-peligro').length;
    
    console.log(`🟢 Estable: ${estable}, 🟡 Vulnerable: ${vulnerable}, 🔴 En Peligro: ${peligro}`);
    
    // Destruir gráfico anterior si existe
    if (graficoEstados) {
        graficoEstados.destroy();
    }
    
    // Crear nuevo gráfico
    const ctx = canvas.getContext('2d');
    graficoEstados = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Estable', 'Vulnerable', 'En Peligro'],
            datasets: [{
                label: 'Cantidad de Especies',
                data: [estable, vulnerable, peligro],
                backgroundColor: [
                    'rgba(76, 175, 80, 0.7)',   // Verde
                    'rgba(255, 152, 0, 0.7)',    // Naranja
                    'rgba(244, 67, 54, 0.7)'     // Rojo
                ],
                borderColor: [
                    'rgba(76, 175, 80, 1)',
                    'rgba(255, 152, 0, 1)',
                    'rgba(244, 67, 54, 1)'
                ],
                borderWidth: 1,
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        precision: 0
                    },
                    title: {
                        display: true,
                        text: 'Número de Especies',
                        font: {
                            size: 12,
                            weight: 'bold'
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Estado de Conservación',
                        font: {
                            size: 12,
                            weight: 'bold'
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
    
    console.log("✅ Gráfico de estados generado");
}

/**
 * Actualizar estadísticas en tiempo real
 */
function actualizarEstadisticas() {
    const especies = JSON.parse(localStorage.getItem('especies')) || [];
    const total = especies.length;
    
    console.log(`📋 Estadísticas actuales: ${total} especies registradas`);
    
    // Podrías agregar aquí más estadísticas si las necesitas
    return {
        total: total,
        flora: especies.filter(e => e.tipo === 'flora').length,
        fauna: especies.filter(e => e.tipo === 'fauna').length,
        enPeligro: especies.filter(e => e.estado === 'en-peligro').length
    };
}

// ==============================================
// INICIALIZACIÓN
// ==============================================

// Hacer funciones disponibles globalmente
window.actualizarGraficos = actualizarGraficos;
window.actualizarEstadisticas = actualizarEstadisticas;

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log("🏁 DOM cargado, inicializando gráficos...");
    
    // Esperar 1 segundo para asegurar que todo esté listo
    setTimeout(function() {
        const resultado = actualizarGraficos();
        if (resultado) {
            console.log("🎉 Sistema de gráficos inicializado correctamente");
        } else {
            console.log("⚠️ Gráficos no se pudieron inicializar (puede ser normal si no hay datos)");
        }
    }, 1000);
});

// ==============================================
// MENSAJE DE CONFIRMACIÓN
// ==============================================

console.log("✅ graficos.js cargado correctamente");
console.log("🔧 Funciones disponibles:");
console.log("   - actualizarGraficos()");
console.log("   - actualizarEstadisticas()");
console.log("=====================================");