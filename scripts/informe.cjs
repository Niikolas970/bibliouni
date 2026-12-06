const fs=require('fs');const base='docs/pruebas/';const ev=base+'evidencias/unidad3/';
const rows=fs.readFileSync('target/site/jacoco/jacoco.csv','utf8').trim().split(/\r?\n/).slice(1).map(l=>{let a=l.split(',');return{paquete:a[1],clase:a[2],lm:+a[7],lc:+a[8],bm:+a[5],bc:+a[6]}});
const pct=(c,m)=>c+m?(100*c/(c+m)).toFixed(2)+'%':'No aplica';
const sum=rs=>rs.reduce((a,r)=>({lc:a.lc+r.lc,lm:a.lm+r.lm,bc:a.bc+r.bc,bm:a.bm+r.bm}),{lc:0,lm:0,bc:0,bm:0});
const global=sum(rows),service=sum(rows.filter(r=>r.paquete.endsWith('.service')));let table='| Paquete / clase | Lineas | Ramas |\n|---|---|---|\n';for(const p of [...new Set(rows.map(r=>r.paquete))]){let t=sum(rows.filter(r=>r.paquete===p));table+=`| ${p} | ${pct(t.lc,t.lm)} | ${pct(t.bc,t.bm)} |\n`;for(const r of rows.filter(r=>r.paquete===p))table+=`| ${r.clase} | ${pct(r.lc,r.lm)} | ${pct(r.bc,r.bm)} |\n`;}
const stats={maven:{total:101,fallos:0,errores:0,omitidas:0,unitarias:58,api:35,integracion:8},cobertura:{global,service},newman:JSON.parse(fs.readFileSync(ev+'postman/newman.json')).run.stats};fs.writeFileSync(ev+'resultados.json',JSON.stringify(stats,null,2));
const report=`# Suite de pruebas completa e informe final de calidad de BiblioUni

Fundacion Universitaria Empresarial — Uniempresarial

Ingenieria de Software · Pruebas de Software

Unidad 3 — Implementacion de pruebas

Nicolas Alejandro Pirajan Rivera

Bogota, Colombia · 6 de diciembre de 2026

## 1. Introduccion
BiblioUni administra libros, estudiantes, prestamos y devoluciones. Este trabajo individual amplia las verificaciones de las unidades anteriores con pruebas HTTP, contratos y automatizacion. Se conserva el historial de Unidad 2 y se trabaja en feature/suite-pruebas, basada en develop a3a76f9, donde fue integrado el PR #5.

## 2. Objetivos
El objetivo general es verificar las reglas de prestamo y la consistencia de la API. Los objetivos especificos son probar operaciones positivas y negativas, validar contratos JSON, medir cobertura y preparar una verificacion repetible en GitHub Actions.

## 3. Resumen ejecutivo
La ejecucion final de Maven registra 101 pruebas, sin fallos, errores ni omisiones (100% de exito). Los servicios alcanzan ${pct(service.lc,service.lm)} de lineas y ${pct(service.bc,service.bm)} de ramas. Newman ejecuta 23 requests y 64 aserciones, todas aprobadas. Swagger UI responde HTTP 200. Las 12 operaciones del OpenAPI generado tienen peticiones correspondientes. CI remoto y Pull Requests nuevos permanecen pendientes de autorizacion; no se presentan como aprobados.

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
Global: lineas ${pct(global.lc,global.lm)}; ramas ${pct(global.bc,global.bm)}. Servicios: lineas ${pct(service.lc,service.lm)}; ramas ${pct(service.bc,service.bm)}. La regla PACKAGE incluye com.bibliouni.bibliouni.service y exige 0.80 en LINE/COVEREDRATIO. prepare-agent, report y check se ejecutan y el log confirma All coverage checks have been met. No se agregaron exclusiones.

${table}

## 11. Integracion continua
El workflow contempla push en main, develop y feature/**, y pull_request hacia main y develop. Usa Ubuntu, Java 21 Temurin, cache Maven, clean verify y artefactos de JaCoCo y Surefire, con contents: read. La ejecucion remota y el artefacto descargable aun no estan verificados: requieren publicar la rama con autorizacion. El badge indica el estado remoto real, no sustituye una ejecucion de esta rama.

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
MockMvc permite comprobar el contrato HTTP y la persistencia sin levantar un servidor externo. Newman complementa esta verificacion sobre una aplicacion real y descubre diferencias entre serializacion, rutas y expectativas del consumidor. JaCoCo ayuda a localizar codigo sin ejecutar, pero no mide por si solo la calidad de las aserciones. El umbral del 80% permanece obligatorio. GitHub Actions solo aportara evidencia remota cuando se publique y termine exitosamente; por ahora su configuracion esta preparada.

## 15. Lecciones aprendidas
Es necesario comprobar las referencias remotas antes de integrar trabajo anterior. Las respuestas 204 requieren aserciones distintas de las respuestas JSON. Los identificadores deben obtenerse de altas reales. Las validaciones de entrada y los errores de integridad necesitan contratos estables. Separar la base de Newman evita contaminar datos de desarrollo. El reporte debe distinguir metodos, invocaciones parametrizadas y aserciones externas para no inflar resultados.

## 16. Limitaciones y conclusiones
Se verificaron reglas funcionales con H2. No se ejecutaron pruebas de carga, seguridad, concurrencia ni compatibilidad MySQL; no se afirma cobertura de esos aspectos. La API no incorpora autenticacion. La version Jupiter difiere del numero mayor solicitado por el material. No se dispone de capturas del Runner ni de CI remoto autorizado. El trabajo local mejora la API y conserva la regresion; la entrega permanece provisional hasta completar publicacion y evidencias manuales.

## 17. Referencias
Spring. (s. f.). Spring Boot reference documentation. https://docs.spring.io/spring-boot/

JUnit Team. (s. f.). JUnit user guide. https://docs.junit.org/current/user-guide/

Mockito. (s. f.). Mockito documentation. https://javadoc.io/doc/org.mockito/mockito-core/latest/org.mockito/org/mockito/Mockito.html

Postman. (s. f.). Newman command-line collection runner. https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/

JaCoCo. (s. f.). Maven plug-in. https://www.jacoco.org/jacoco/trunk/doc/maven.html

GitHub. (s. f.). Building and testing Java with Maven. https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-maven

OpenAPI Initiative. (s. f.). OpenAPI specification. https://spec.openapis.org/oas/latest.html

Uniempresarial. (2026). Unidad 3: Implementacion de pruebas [Requisitos academicos suministrados por el estudiante; PDF no disponible en el repositorio inspeccionado].

## 18. Evidencias y enlaces
Repositorio: https://github.com/Niikolas970/bibliouni

PR Unidad 2: https://github.com/Niikolas970/bibliouni/pull/5

Actions: https://github.com/Niikolas970/bibliouni/actions

PR Unidad 3 y PR final: pendientes de autorizacion; no se inventan URLs.

Evidencias: evidencias/unidad3/maven.log, surefire/, jacoco/index.html, openapi.json, matriz-endpoints.md, postman/newman.json y postman/newman.html.

Capturas autenticas pendientes: Runner Postman, JaCoCo por paquetes y GitHub Actions verde. Consultar instrucciones_capturas.md. No se insertaron imagenes simuladas.
`;
fs.writeFileSync(base+'informe_final.md',report,'utf8');
fs.writeFileSync('README.md',`# BiblioUni

[![CI](https://github.com/Niikolas970/bibliouni/actions/workflows/ci.yml/badge.svg)](https://github.com/Niikolas970/bibliouni/actions/workflows/ci.yml)

Backend academico de biblioteca de Uniempresarial: libros, estudiantes, prestamos, devoluciones y multas de 2.000 COP diarios.

## Tecnologias y arquitectura
Java 21, Spring Boot 4.1.2, Maven, JPA, H2, Jupiter 6.0.3, Mockito, MockMvc, JaCoCo y springdoc. Capas controller, service, repository y model. Libro equivale a Material en la guia academica.

## Instalacion y ejecucion
Instalar JDK 21 y Maven. Clonar el repositorio y ejecutar:

\`\`\`sh
mvn clean verify
mvn spring-boot:run
\`\`\`

H2 en memoria se configura en application.properties; los datos desaparecen al detener la aplicacion. No requiere claves externas. API en http://localhost:8080/api/libros y Swagger en http://localhost:8080/swagger-ui/index.html. OpenAPI en /v3/api-docs. El wrapper recibido presenta un problema de arranque en este entorno Windows; se verifico con Maven instalado.

## Pruebas y cobertura
Ejecutar mvn clean verify. En este entorno: mvn -Dmaven.repo.local=.maven-cache clean verify. Abrir target/site/jacoco/index.html. Umbral obligatorio de servicios: 80%. Ultima verificacion: 101 ejecuciones, cero fallos; servicios 100% de lineas y ramas. Global: ${pct(global.lc,global.lm)} de lineas y ${pct(global.bc,global.bm)} de ramas.

## Postman y Newman
Importar ambos JSON de postman/. Seleccionar el entorno y ajustar baseUrl. Ejecutar la coleccion completa sobre H2 aislada:

\`\`\`sh
java -jar target/bibliouni-0.0.1-SNAPSHOT.jar --server.port=18080 --spring.datasource.url=jdbc:h2:mem:unidad3
npm install --prefix .newman newman@6 --no-audit --no-fund
node .newman/node_modules/newman/bin/newman.js run postman/BiblioUni.postman_collection.json -e postman/BiblioUni.postman_environment.json -r cli,json --reporter-json-export docs/pruebas/evidencias/unidad3/postman/newman.json
\`\`\`

Resultado real: 23 requests, 64 aserciones aprobadas. Cobertura OpenAPI: 12/12 operaciones. Los IDs se obtienen de las respuestas. La coleccion es el artefacto definitivo; los scripts de generacion son auxiliares. Detener la aplicacion antes de clean verify en Windows para liberar el JAR.

## Documentacion
- [Unidad 1](docs/pruebas/estrategia.md)
- [Unidad 2](docs/pruebas/README_unidad2.md)
- [Informe Unidad 3](docs/pruebas/informe_final.md)
- [Matriz OpenAPI](docs/pruebas/evidencias/unidad3/matriz-endpoints.md)

## Limitaciones
CI remoto y PR pendientes de autorizacion. Capturas manuales pendientes. Sin pruebas de carga, seguridad, concurrencia ni MySQL. Jupiter 6 conserva el enfoque Jupiter del material JUnit 5; se mantiene la version administrada por Boot.
`);
console.log(JSON.stringify({global,service}));
