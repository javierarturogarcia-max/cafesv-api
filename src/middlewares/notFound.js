// Ruta no encontrada -> 404 en formato JSON consistente.
export function notFound(req, res) {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
}
