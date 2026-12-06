package com.bibliouni.bibliouni.controller;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import com.bibliouni.bibliouni.repository.LibroRepository;
import com.bibliouni.bibliouni.model.Libro;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test") @Transactional
class LibroApiTest {
 @Autowired MockMvc mvc;
 @Autowired LibroRepository libros;
 private Long crear() { return libros.save(new Libro("Titulo","Autor","API-TEST",1)).getId(); }
 private String datos(int cantidad) { return "{\"titulo\":\"Nuevo\",\"autor\":\"Autor\",\"isbn\":\"API-NUEVO\",\"cantidadDisponible\":"+cantidad+"}"; }
 @Test void listar() throws Exception { crear(); mvc.perform(get("/api/libros")).andExpect(status().isOk()).andExpect(content().contentTypeCompatibleWith("application/json")).andExpect(jsonPath("$").isArray()); }
 @Test void consultar() throws Exception { mvc.perform(get("/api/libros/"+crear())).andExpect(status().isOk()).andExpect(jsonPath("$.titulo").value("Titulo")).andExpect(jsonPath("$.cantidadDisponible").isNumber()); }
 @Test void registrar() throws Exception { mvc.perform(post("/api/libros").contentType("application/json").content(datos(1))).andExpect(status().isCreated()).andExpect(jsonPath("$.id").isNumber()); }
 @Test void negativo() throws Exception { mvc.perform(post("/api/libros").contentType("application/json").content(datos(-1))).andExpect(status().isBadRequest()).andExpect(jsonPath("$.error").isString()); }
 @Test void duplicado() throws Exception { crear(); mvc.perform(post("/api/libros").contentType("application/json").content(datos(1).replace("API-NUEVO","API-TEST"))).andExpect(status().isConflict()); }
 @Test void actualizar() throws Exception { mvc.perform(put("/api/libros/"+crear()).contentType("application/json").content(datos(0))).andExpect(status().isOk()).andExpect(jsonPath("$.cantidadDisponible").value(0)); }
 @Test void actualizarInvalido() throws Exception { mvc.perform(put("/api/libros/"+crear()).contentType("application/json").content(datos(-1))).andExpect(status().isBadRequest()); }
 @Test void eliminar() throws Exception { mvc.perform(delete("/api/libros/"+crear())).andExpect(status().isNoContent()).andExpect(content().string("")); }
 @Test void eliminarAusente() throws Exception { mvc.perform(delete("/api/libros/900099")).andExpect(status().isNotFound()); }
 @Test void actualizarAusente() throws Exception { mvc.perform(put("/api/libros/900099").contentType("application/json").content(datos(1))).andExpect(status().isNotFound()); }
}
