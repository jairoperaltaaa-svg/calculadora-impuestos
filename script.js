document.getElementById('taxForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores
    const ingresosBrutos = parseFloat(document.getElementById('ingresosBrutos').value);
    const porcentajeImpuestos = parseFloat(document.getElementById('porcentajeImpuestos').value);
    
    // Calcular
    const montoImpuestos = (ingresosBrutos * porcentajeImpuestos) / 100;
    const ingresoNeto = ingresosBrutos - montoImpuestos;
    
    // Mostrar resultado
    document.getElementById('resultadoBruto').textContent = ingresosBrutos.toFixed(2);
    document.getElementById('resultadoImpuestos').textContent = montoImpuestos.toFixed(2);
    document.getElementById('resultadoNeto').textContent = ingresoNeto.toFixed(2);
    
    document.getElementById('resultado').style.display = 'block';
    
    // Desplazarse suavemente al resultado
    document.getElementById('resultado').scrollIntoView({ 
        behavior: 'smooth' 
    });
});

// Cambiar porcentaje automáticamente según país
document.getElementById('pais').addEventListener('change', function() {
    const porcentaje = this.value;
    document.getElementById('porcentajeImpuestos').value = porcentaje;
});