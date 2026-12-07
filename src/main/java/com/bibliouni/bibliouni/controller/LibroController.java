package com.bibliouni.bibliouni.controller;

import com.bibliouni.bibliouni.model.Libro;
import com.bibliouni.bibliouni.service.LibroService;
import com.bibliouni.bibliouni.repository.LibroRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/libros")
public class LibroController {
    private final LibroService servicio;
    private final LibroRepository repositorio;
    public LibroController(LibroService servicio, LibroRepository repositorio) {
        this.servicio = servicio;
        this.repositorio = repositorio;
    }
    public record Actualizacion(@NotBlank String titulo, @NotBlank String autor,
                                @NotBlank String isbn, @PositiveOrZero int cantidadDisponible) {}
    @GetMapping public List<Libro> listarLibros() { return servicio.listarLibros(); }
    @GetMapping("/{id}") public Libro buscar(@PathVariable Long id) {
        return servicio.buscarPorId(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Libro inexistente"));
    }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Libro registrarLibro(@Valid @RequestBody Libro libro) { return servicio.registrarLibro(libro); }
    @PutMapping("/{id}") public Libro actualizar(@PathVariable Long id, @Valid @RequestBody Actualizacion datos) {
        Libro libro = buscar(id);
        if (!libro.getIsbn().equals(datos.isbn()) && repositorio.existsByIsbn(datos.isbn()))
            throw new IllegalStateException("Ya existe un libro registrado con ese ISBN");
        libro.setTitulo(datos.titulo()); libro.setAutor(datos.autor()); libro.setIsbn(datos.isbn());
        libro.setCantidadDisponible(datos.cantidadDisponible());
        return repositorio.save(libro);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) { repositorio.delete(buscar(id)); }
}
