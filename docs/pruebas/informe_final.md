# Suite de pruebas completa e informe final de calidad de BiblioUni

Fundación Universitaria Empresarial — Uniempresarial

Ingeniería de Software · Pruebas de Software

Unidad 3 — Implementación de pruebas

Nicolás Alejandro Piraján Rivera

Bogotá, Colombia · 6 de diciembre de 2026

## 1. Introduccion
BiblioUni administra libros, estudiantes, prestamos y devoluciones. Este trabajo individual amplia las verificaciones de las unidades anteriores con pruebas HTTP, contratos y automatizacion. Se conserva el historial de Unidad 2 y se trabaja en feature/suite-pruebas, basada en develop a3a76f9, donde fue integrado el PR #5.

## 2. Objetivos
El objetivo general es verificar las reglas de prestamo y la consistencia de la API. Los objetivos especificos son probar operaciones positivas y negativas, validar contratos JSON, medir cobertura y preparar una verificacion repetible en GitHub Actions.

## 3. Resumen ejecutivo
La ejecucion final de Maven registra 101 pruebas, sin fallos, errores ni omisiones (100% de exito). Los servicios alcanzan 100.00% de lineas y 100.00% de ramas. Newman ejecuta 23 requests y 64 aserciones, todas aprobadas. Swagger UI responde HTTP 200. Las 12 operaciones del OpenAPI generado tienen peticiones correspondientes. CI remoto verificado con resultado success. PR #6 integrado en develop; PR #7 abierto hacia main, sin fusionar.

## 4. Proyecto y alcance
La arquitectura existente utiliza controladores REST, servicios de negocio y repositorios Spring Data JPA. LibroController y /api/libros equivalen academicamente a MaterialController y /api/materiales; no se duplico el dominio. Los libros requieren titulo, autor e ISBN no vacios y disponibilidad no negativa. La regla historica del ISBN es obligatoriedad y unicidad; no se impone ISBN-13 porque los datos y pruebas anteriores admiten identificadores internos. Los prestamos requieren referencias existentes, fechas ordenadas y disponibilidad. La multa es de 2.000 COP por dia de retraso. La devolucion restaura un ejemplar y no puede repetirse. El historial impide eliminar libros relacionados mediante integridad referencial.

## 5. Herramientas y entorno
Java 21, Spring Boot 4.1.2, Maven, Jupiter 6.0.3, Mockito, H2, MockMvc, JaCoCo 0.8.14, springdoc 3.1.1 y Newman 6. La version de Jupiter la administra Spring Boot. Se utilizan las anotaciones y extensiones Jupiter compatibles con el enfoque del material JUnit 5; existe una diferencia academica explicita de version mayor. No se forzo un downgrade. El entorno local es Windows y el workflow usa Ubuntu con Temurin 21. La cache Maven se ubica en .maven-cache y no se versiona.

## 6. Metodologia
Se conservaron las pruebas existentes y se agregaron casos HTTP independientes con H2. Las pruebas de libros y prestamos usan transacciones para revertir sus datos. La coleccion crea identificadores desde respuestas reales y utiliza un ISBN unico por ejecucion. La verificacion final se ejecuta con mvn -Dmaven.repo.local=.maven-cache clean verify. Newman utiliza una instancia separada con H2 en memoria y puerto 18080.

## 7. Resultados Maven y clasificacion
| Categoria exclusiva | Ejecuciones |
|---|---:|
| Unitarias: servicios y modelo | 58 |
| API: clases del paquete controller | 35 |
| Integracion: repositorio, contexto y servicio H2 | 8 |
| Total | 101 |
| Fallos / errores / omisiones | 0 / 0 / 0 |

Las seis ejecuciones de los dos metodos parametrizados @ValueSource estan incluidas en API, no se suman de nuevo. Las clases de servicio tambien contienen parametrizacion historica; el XML de Surefire permite consultar cada invocacion. La suite nueva LibroApiTest contiene 10 metodos y PrestamoApiTest 9; cubren conjuntamente GET, POST, PUT y DELETE. RegresionApiTest y ConsultaApiTest se conservan. La agrupacion API indica tecnologia de prueba, aunque tambien integra Spring y H2.

## 8. Resultados MockMvc
Se verifican listado, consulta, registro, duplicados, cantidad negativa, actualizacion, validacion, eliminacion y ausencia de recursos. En prestamos se verifican registro valido con JSON anidado, agotamiento de stock, fechas invalidas, devolucion, multa de 4.000 COP por dos dias y devolucion duplicada. Las respuestas 204 se comprueban sin cuerpo. Las nuevas altas de prestamos usan @Valid sobre un DTO de referencias, evitando confiar en objetos del cliente. Las actualizaciones de libros y altas de estudiantes tambien validan DTO.

## 9. Postman, Newman y OpenAPI
Se genero OpenAPI desde /v3/api-docs y se comprobo /swagger-ui/index.html. La coleccion v2.1 contiene 23 peticiones y 64 aserciones, con cero fallos en la ejecucion exportada. Verifica tipos, errores, multa exacta, referencias anidadas y ausencia de cuerpo en 204. La matriz evidencia 12/12 operaciones cubiertas (100%), incluyendo el endpoint de estado por transparencia. Los resultados HTTP reales y las aserciones individuales estan en postman/newman.json. El HTML es una presentacion generada de ese JSON, no una captura del Runner.

## 10. Cobertura JaCoCo
Global: lineas 92.73%; ramas 96.88%. Servicios: lineas 100.00%; ramas 100.00%. La regla PACKAGE incluye com.bibliouni.bibliouni.service y exige 0.80 en LINE/COVEREDRATIO. prepare-agent, report y check se ejecutan y el log confirma All coverage checks have been met. No se agregaron exclusiones.

| Paquete / clase | Lineas | Ramas |
|---|---|---|
| com.bibliouni.bibliouni.service | 100.00% | 100.00% |
| LibroService | 100.00% | 100.00% |
| PrestamoService | 100.00% | 100.00% |
| com.bibliouni.bibliouni | 33.33% | No aplica |
| BibliouniApplication | 33.33% | No aplica |
| com.bibliouni.bibliouni.model | 89.29% | No aplica |
| Prestamo | 100.00% | No aplica |
| Libro | 100.00% | No aplica |
| Estudiante | 64.71% | No aplica |
| com.bibliouni.bibliouni.exception | 90.91% | No aplica |
| GlobalExceptionHandler | 90.91% | No aplica |
| com.bibliouni.bibliouni.controller | 90.32% | 50.00% |
| LibroController.Actualizacion | 100.00% | No aplica |
| LibroController | 92.86% | 50.00% |
| EstudianteController.Alta | 0.00% | No aplica |
| PrestamoController | 100.00% | No aplica |
| EstadoController | 100.00% | No aplica |
| EstudianteController | 50.00% | No aplica |
| PrestamoController.Alta | 100.00% | No aplica |


## 11. Integracion continua
El workflow contempla push en main, develop y feature/**, y pull_request hacia main y develop. Usa Ubuntu, Java 21 Temurin, cache Maven, clean verify y artefactos de JaCoCo y Surefire, con contents: read. La ejecucion remota https://github.com/Niikolas970/bibliouni/actions/runs/47716818943 termino con success para el PR #7. El artefacto quality-reports esta disponible y no ha expirado. El badge indica el estado remoto real, no sustituye una ejecucion de esta rama.

## 12. Registro de defectos verificables
| ID | Descripcion y reproduccion | Esperado / obtenido | Severidad | Estado y evidencia |
|---|---|---|---|---|
| HIST-01 | Unidad 2: POST /api/libros con {} | Error JSON 400 / 400 sin el contrato de error esperado | Media | Corregido en 6eaba68; evidencias unidad2/08-integracion y 09-integracion-corregida; RegresionApiTest.debeResponder400ParaCuerpoNoDeserializable |
| HIST-02 | Unidad 2: registrar prestamo con referencia separada y stock desactualizado | Consultar stock persistido / se confiaba en el objeto recibido | Alta | Corregido en 6eaba68; diff de PrestamoService y evidencia unidad2/10-stock-persistido |
| U3-01 | Eliminar un libro con prestamo relacionado | Conflicto HTTP controlado / no existia manejo de DataIntegrityViolationException en el advice inicial | Media | Corregido con respuesta 409; Newman: Integridad libro; comparacion del advice en a3a76f9 con el actual |

No se contabilizan como defectos funcionales los permisos de cache Maven ni el bloqueo del JAR por la aplicacion en ejecucion. Tampoco se presentan contratos TDD deliberadamente incompletos como defectos encontrados. Los historicos se identifican como tales; no se atribuye a Unidad 3 su deteccion original. Los casos de reproduccion deben ejecutarse en una base aislada.

## 13. Metricas adicionales
Tasa de exito Maven = 101/101 x 100 = 100%. Tasa de exito de aserciones Newman = 64/64 x 100 = 100%. Cobertura de operaciones = 12/12 x 100 = 100%. Incremento respecto a 70 pruebas de Unidad 2 = (101-70)/70 x 100 = 44,29%. Tasa de resolucion de los tres defectos registrados = 3/3 x 100 = 100%, considerando dos historicos y uno de Unidad 3. Servicios mantienen el 100%; la cobertura global cambia por la ampliacion de controladores. No se calcula densidad de defectos ni se interpreta cobertura como ausencia de errores.

## 14. Analisis critico
MockMvc permite comprobar el contrato HTTP y la persistencia sin levantar un servidor externo. Newman complementa esta verificacion sobre una aplicacion real y descubre diferencias entre serializacion, rutas y expectativas del consumidor. JaCoCo ayuda a localizar codigo sin ejecutar, pero no mide por si solo la calidad de las aserciones. El umbral del 80% permanece obligatorio. GitHub Actions ejecuto Maven en Ubuntu con exito tanto en la rama de trabajo como en develop y el PR final. Los metadatos reales de ejecucion y artefactos se conservan en evidencias/unidad3/ci/.

## 15. Lecciones aprendidas
Es necesario comprobar las referencias remotas antes de integrar trabajo anterior. Las respuestas 204 requieren aserciones distintas de las respuestas JSON. Los identificadores deben obtenerse de altas reales. Las validaciones de entrada y los errores de integridad necesitan contratos estables. Separar la base de Newman evita contaminar datos de desarrollo. El reporte debe distinguir metodos, invocaciones parametrizadas y aserciones externas para no inflar resultados.

## 16. Limitaciones y conclusiones
Se verificaron reglas funcionales con H2. No se ejecutaron pruebas de carga, seguridad, concurrencia ni compatibilidad MySQL; no se afirma cobertura de esos aspectos. La API no incorpora autenticacion. La version Jupiter difiere del numero mayor solicitado por el material. Se incorporaron las tres capturas autenticas suministradas por el estudiante y verificadas visualmente: Runner, JaCoCo y GitHub Actions. El trabajo local mejora la API y conserva la regresion; la entrega incluye las capturas autenticas. El PR final hacia main se mantiene abierto por instruccion expresa.

## 17. Referencias
Spring. (s. f.). Spring Boot reference documentation. https://docs.spring.io/spring-boot/

JUnit Team. (s. f.). JUnit user guide. https://docs.junit.org/current/user-guide/

Mockito. (s. f.). Mockito documentation. https://javadoc.io/doc/org.mockito/mockito-core/latest/org.mockito/org/mockito/Mockito.html

Postman. (s. f.). Newman command-line collection runner. https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/

JaCoCo. (s. f.). Maven plug-in. https://www.jacoco.org/jacoco/trunk/doc/maven.html

GitHub. (s. f.). Building and testing Java with Maven. https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-maven

OpenAPI Initiative. (s. f.). OpenAPI specification. https://spec.openapis.org/oas/latest.html

Uniempresarial. (2026). Unidad 3: Implementación de pruebas [Requisitos academicos suministrados por el estudiante; PDF no disponible en el repositorio inspeccionado].

## 18. Evidencias y enlaces
Repositorio: https://github.com/Niikolas970/bibliouni

PR Unidad 2: https://github.com/Niikolas970/bibliouni/pull/5

Actions: https://github.com/Niikolas970/bibliouni/actions

PR Unidad 3: https://github.com/Niikolas970/bibliouni/pull/6 (integrado en develop).

PR final: https://github.com/Niikolas970/bibliouni/pull/7 (abierto hacia main, sin fusionar).

CI exitoso: https://github.com/Niikolas970/bibliouni/actions/runs/47716818943

Integracion de Unidad 3: 79d77a5f4ac5d3549bcec97cce58bcbfb1e2e1ac; conserva a3a76f9 como ancestro.

Evidencias: evidencias/unidad3/maven.log, surefire/, jacoco/index.html, openapi.json, matriz-endpoints.md, postman/newman.json y postman/newman.html.

Capturas autenticas incorporadas en el apartado siguiente. La captura JaCoCo muestra cobertura de instrucciones del 91%; esta medida es distinta de la cobertura de lineas del 92,73%.

Parametrizacion total verificada en Surefire: 10 metodos y 40 invocaciones, incluidas en las 101 ejecuciones. Metodos totales de prueba: 71.


## 19. Collection Runner y evidencias graficas finales

La ejecucion manual de Postman Collection Runner, cotejada visualmente con la captura, registra 64 aserciones aprobadas, 0 fallidas, 0 errores y 0 omitidas; duracion de 2,865 segundos y respuesta promedio de 34 ms. Corresponde a una ejecucion diferente de Newman. No se suman sus 64 aserciones a las de Newman ni a las 101 pruebas Maven. Newman conserva su reporte JSON original y sus tiempos propios.

![Postman Collection Runner: 64 aprobadas y cero fallos](evidencias/unidad3/postman/07_Captura_Postman.png)

![JaCoCo: cobertura por paquetes; servicios al 100%](evidencias/unidad3/jacoco/08_Captura_JaCoCo.png)

![GitHub Actions: CI exitoso y artefacto quality-reports](evidencias/unidad3/09_Captura_GitHub_Actions.png)

La captura de GitHub Actions evidencia una ejecucion anterior exitosa del PR #7. Los checks de la actualizacion documental final se consultan en el mismo PR; no se atribuye esta imagen a una ejecucion posterior.
