package com.bibliouni.bibliouni.controller;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test") @org.springframework.transaction.annotation.Transactional
class PrestamoApiTest {
  @Autowired MockMvc mvc;
 @Autowired com.bibliouni.bibliouni.repository.LibroRepository libros;
 @Autowired com.bibliouni.bibliouni.repository.EstudianteRepository estudiantes;
 @Autowired com.bibliouni.bibliouni.repository.PrestamoRepository prestamos;
 private String alta(int cantidad) {
  var libro=libros.save(new com.bibliouni.bibliouni.model.Libro("API","QA",java.util.UUID.randomUUID().toString(),cantidad));
  var estudiante=estudiantes.save(new com.bibliouni.bibliouni.model.Estudiante(java.util.UUID.randomUUID().toString(),"QA",java.util.UUID.randomUUID()+"@example.com"));
  return "{\"libroId\":"+libro.getId()+",\"estudianteId\":"+estudiante.getId()+",\"fechaPrestamo\":\"2026-12-01\",\"fechaVencimiento\":\"2026-12-08\"}";
 }
 @Test void registrarValido() throws Exception { mvc.perform(post("/api/prestamos").contentType("application/json").content(alta(1))).andExpect(status().isCreated()).andExpect(jsonPath("$.libro.cantidadDisponible").value(0)).andExpect(jsonPath("$.estudiante.nombre").value("QA")); }
 @Test void sinStock() throws Exception { mvc.perform(post("/api/prestamos").contentType("application/json").content(alta(0))).andExpect(status().isConflict()); }
 @Test void fechasInvalidas() throws Exception { mvc.perform(post("/api/prestamos").contentType("application/json").content(alta(1).replace("2026-12-08","2026-11-30"))).andExpect(status().isBadRequest()); }
 @Test void devolverYCalcular() throws Exception {
  String cuerpo=alta(1); var patron=java.util.regex.Pattern.compile("libroId\\\":(\\d+)").matcher(cuerpo); patron.find(); Long libroId=Long.valueOf(patron.group(1));
  mvc.perform(post("/api/prestamos").contentType("application/json").content(cuerpo)).andExpect(status().isCreated());
  Long id=prestamos.findAll().stream().filter(p->p.getLibro().getId().equals(libroId)).findFirst().orElseThrow().getId();
  mvc.perform(get("/api/prestamos/"+id+"/multa?fecha=2026-12-10")).andExpect(status().isOk()).andExpect(jsonPath("$.multa").value(4000));
  mvc.perform(put("/api/prestamos/"+id+"/devolucion?fecha=2026-12-10")).andExpect(status().isOk()).andExpect(jsonPath("$.libro.cantidadDisponible").value(1));
  mvc.perform(put("/api/prestamos/"+id+"/devolucion?fecha=2026-12-10")).andExpect(status().isConflict());
 }
 @Test void listar() throws Exception { mvc.perform(get("/api/prestamos")).andExpect(status().isOk()).andExpect(content().contentTypeCompatibleWith("application/json")).andExpect(jsonPath("$").isArray()); }
 @Test void obligatorios() throws Exception { mvc.perform(post("/api/prestamos").contentType("application/json").content("{}")).andExpect(status().isBadRequest()).andExpect(jsonPath("$.error").isString()); }
 @Test void libroAusente() throws Exception { mvc.perform(post("/api/prestamos").contentType("application/json").content("{\"libroId\":900099,\"estudianteId\":900099,\"fechaPrestamo\":\"2026-12-01\",\"fechaVencimiento\":\"2026-12-08\"}")).andExpect(status().isNotFound()); }
 @Test void devolucionAusente() throws Exception { mvc.perform(put("/api/prestamos/900099/devolucion?fecha=2026-12-09")).andExpect(status().isNotFound()); }
 @Test void multaAusente() throws Exception { mvc.perform(get("/api/prestamos/900099/multa?fecha=2026-12-09")).andExpect(status().isNotFound()); }
}

