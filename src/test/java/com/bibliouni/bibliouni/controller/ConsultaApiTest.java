package com.bibliouni.bibliouni.controller;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ConsultaApiTest {
 @Autowired MockMvc mvc;
 @ParameterizedTest @ValueSource(longs={900001,900002,Long.MAX_VALUE})
 void libroInexistente(Long id) throws Exception { mvc.perform(get("/api/libros/"+id)).andExpect(status().isNotFound()); }
 @ParameterizedTest @ValueSource(longs={900001,900002,Long.MAX_VALUE})
 void prestamoInexistente(Long id) throws Exception { mvc.perform(get("/api/prestamos/"+id)).andExpect(status().isNotFound()); }

 @org.junit.jupiter.api.Test void librosAusente810002() throws Exception { mvc.perform(get("/api/libros/810002")).andExpect(status().isNotFound()); }
 @org.junit.jupiter.api.Test void librosAusente810004() throws Exception { mvc.perform(get("/api/libros/810004")).andExpect(status().isNotFound()); }
 @org.junit.jupiter.api.Test void librosAusente810006() throws Exception { mvc.perform(get("/api/libros/810006")).andExpect(status().isNotFound()); }
 @org.junit.jupiter.api.Test void prestamosAusente810002() throws Exception { mvc.perform(get("/api/prestamos/810002")).andExpect(status().isNotFound()); }
 @org.junit.jupiter.api.Test void prestamosAusente810004() throws Exception { mvc.perform(get("/api/prestamos/810004")).andExpect(status().isNotFound()); }
 @org.junit.jupiter.api.Test void prestamosAusente810006() throws Exception { mvc.perform(get("/api/prestamos/810006")).andExpect(status().isNotFound()); }
}

