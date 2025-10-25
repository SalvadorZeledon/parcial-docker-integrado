const express = require('express');
const app = express();
const PORT = 3000;

// endpoint raíz - devuelve datos del estudiante
app.get('/', (req, res) => {
  res.json({
    nombre: 'Salvador Alfredo Zeledón Olivo',
    expediente: '27021',
    codigo: 'zo23i-i01-001',
    materia: 'Implantación de Sistemas',
    proyecto: 'Segundo Parcial - Docker Integrado'
  });
});

// endpoint de healthcheck
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
