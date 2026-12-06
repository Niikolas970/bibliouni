| Metodo | Ruta | Peticiones | Resultado |
|---|---|---|---|
| PUT | /api/prestamos/{id}/devolucion | Devolver, Devolucion duplicada | Ejecutado |
| GET | /api/libros/{id} | Consultar libro | Ejecutado |
| PUT | /api/libros/{id} | Actualizar libro, Actualizar invalido | Ejecutado |
| DELETE | /api/libros/{id} | Integridad libro, Eliminar libro | Ejecutado |
| GET | /api/prestamos | Listar prestamos | Ejecutado |
| POST | /api/prestamos | Crear prestamo, Sin disponibilidad, Prestamo incompleto | Ejecutado |
| GET | /api/libros | Listar libros | Ejecutado |
| POST | /api/libros | Crear libro, Duplicado, Cantidad negativa, Libro incompleto, Crear libro eliminable | Ejecutado |
| POST | /api/estudiantes | Crear estudiante, Estudiante invalido | Ejecutado |
| GET | /api/prestamos/{id} | Consultar prestamo | Ejecutado |
| GET | /api/prestamos/{id}/multa | Multa tardia, Multa a tiempo | Ejecutado |
| GET | /api/estado | Estado | Ejecutado |

Cobertura: 12/12 = 100.00%.
