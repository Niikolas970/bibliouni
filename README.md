# BiblioUni

[![CI](https://github.com/Niikolas970/bibliouni/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/Niikolas970/bibliouni/actions/workflows/ci.yml)

Backend academico de biblioteca de Uniempresarial: libros, estudiantes, prestamos, devoluciones y multas de 2.000 COP diarios.

## Tecnologias y arquitectura
Java 21, Spring Boot 4.1.2, Maven, JPA, H2, Jupiter 6.0.3, Mockito, MockMvc, JaCoCo y springdoc. Capas controller, service, repository y model. Libro equivale a Material en la guia academica.

## Instalacion y ejecucion
Instalar JDK 21 y Maven. Clonar el repositorio y ejecutar:

```sh
mvn clean verify
mvn spring-boot:run
```

H2 en memoria se configura en application.properties; los datos desaparecen al detener la aplicacion. No requiere claves externas. API en http://localhost:8080/api/libros y Swagger en http://localhost:8080/swagger-ui/index.html. OpenAPI en /v3/api-docs. El wrapper recibido presenta un problema de arranque en este entorno Windows; se verifico con Maven instalado.

## Pruebas y cobertura
Ejecutar mvn clean verify. En este entorno: mvn -Dmaven.repo.local=.maven-cache clean verify. Abrir target/site/jacoco/index.html. Umbral obligatorio de servicios: 80%. Ultima verificacion: 101 ejecuciones, cero fallos; servicios 100% de lineas y ramas. Global: 92.73% de lineas y 96.88% de ramas.

## Postman y Newman
Importar ambos JSON de postman/. Seleccionar el entorno y ajustar baseUrl. Ejecutar la coleccion completa sobre H2 aislada:

```sh
java -jar target/bibliouni-0.0.1-SNAPSHOT.jar --server.port=18080 --spring.datasource.url=jdbc:h2:mem:unidad3
npm install --prefix .newman newman@6 --no-audit --no-fund
node .newman/node_modules/newman/bin/newman.js run postman/BiblioUni.postman_collection.json -e postman/BiblioUni.postman_environment.json -r cli,json --reporter-json-export docs/pruebas/evidencias/unidad3/postman/newman.json
```

Resultado real: 23 requests, 64 aserciones aprobadas. Cobertura OpenAPI: 12/12 operaciones. Los IDs se obtienen de las respuestas. La coleccion es el artefacto definitivo; los scripts de generacion son auxiliares. Detener la aplicacion antes de clean verify en Windows para liberar el JAR.

## Documentacion
- [Unidad 1](docs/pruebas/estrategia.md)
- [Unidad 2](docs/pruebas/README_unidad2.md)
- [Informe Unidad 3](docs/pruebas/informe_final.md)
- [Matriz OpenAPI](docs/pruebas/evidencias/unidad3/matriz-endpoints.md)

## Limitaciones
CI remoto aprobado. [PR #6](https://github.com/Niikolas970/bibliouni/pull/6) integrado en develop; [PR #7](https://github.com/Niikolas970/bibliouni/pull/7) abierto hacia main. [Ejecucion exitosa](https://github.com/Niikolas970/bibliouni/actions/runs/47716818943). Capturas autenticas incorporadas al informe. Runner manual: 64 aserciones aprobadas, cero fallos, 2,865 s y promedio 34 ms; ejecucion separada de Newman. Sin pruebas de carga, seguridad, concurrencia ni MySQL. Jupiter 6 conserva el enfoque Jupiter del material JUnit 5; se mantiene la version administrada por Boot.

