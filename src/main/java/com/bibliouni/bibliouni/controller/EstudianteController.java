package com.bibliouni.bibliouni.controller;
import com.bibliouni.bibliouni.model.Estudiante;
import com.bibliouni.bibliouni.repository.EstudianteRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {
 private final EstudianteRepository repositorio;
 public EstudianteController(EstudianteRepository repositorio) { this.repositorio=repositorio; }
 public record Alta(@NotBlank String identificacion, @NotBlank String nombre, @NotBlank @Email String correo) {}
 @PostMapping @ResponseStatus(HttpStatus.CREATED)
 public Estudiante registrar(@Valid @RequestBody Alta datos) {
  return repositorio.save(new Estudiante(datos.identificacion(), datos.nombre(), datos.correo()));
 }
}
