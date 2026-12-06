package com.bibliouni.bibliouni.controller;

import com.bibliouni.bibliouni.model.Prestamo;
import com.bibliouni.bibliouni.repository.PrestamoRepository;
import com.bibliouni.bibliouni.service.PrestamoService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/prestamos")
public class PrestamoController {
    private final PrestamoService servicio;
    private final com.bibliouni.bibliouni.repository.LibroRepository libros;
    private final com.bibliouni.bibliouni.repository.EstudianteRepository estudiantes;
    private final PrestamoRepository repositorio;
    public PrestamoController(PrestamoService servicio, PrestamoRepository repositorio, com.bibliouni.bibliouni.repository.LibroRepository libros, com.bibliouni.bibliouni.repository.EstudianteRepository estudiantes) {
        this.servicio = servicio; this.repositorio = repositorio; this.libros = libros; this.estudiantes = estudiantes;
    }
    public record Alta(@jakarta.validation.constraints.NotNull @jakarta.validation.constraints.Positive Long libroId,
                       @jakarta.validation.constraints.NotNull @jakarta.validation.constraints.Positive Long estudianteId,
                       @jakarta.validation.constraints.NotNull LocalDate fechaPrestamo,
                       @jakarta.validation.constraints.NotNull LocalDate fechaVencimiento) {}
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Prestamo registrar(@jakarta.validation.Valid @RequestBody Alta datos) {
        var libro = libros.findById(datos.libroId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Libro inexistente"));
        var estudiante = estudiantes.findById(datos.estudianteId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante inexistente"));
        return servicio.registrarPrestamo(new Prestamo(libro, estudiante, datos.fechaPrestamo(), datos.fechaVencimiento()));
    }
    @GetMapping public List<Prestamo> listar() { return repositorio.findAll(); }
    @GetMapping("/{id}") public Prestamo buscar(@PathVariable Long id) {
        return servicio.buscarPorId(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Prestamo inexistente"));
    }
    @PutMapping("/{id}/devolucion") public Prestamo devolver(@PathVariable Long id, @RequestParam LocalDate fecha) {
        buscar(id); return servicio.registrarDevolucion(id, fecha);
    }
    @GetMapping("/{id}/multa") public java.util.Map<String, Long> multa(@PathVariable Long id, @RequestParam LocalDate fecha) {
        return java.util.Map.of("multa", servicio.calcularMulta(buscar(id), fecha));
    }
}

