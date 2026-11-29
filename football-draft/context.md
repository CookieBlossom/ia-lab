# FOOTBALL DRAFT — PROJECT CONTEXT
**Documento maestro de contexto para desarrollo con IA**  
**Versión:** 2.0  
**Fecha de actualización:** 28 de noviembre de 2026  
**Estado:** Definición del MVP y preparación del desarrollo

---

# 1. INSTRUCCIONES PRINCIPALES PARA LA IA DESARROLLADORA

Actúa como desarrollador full-stack senior y responsable técnico del proyecto Football Draft.

Tu responsabilidad es desarrollar la aplicación web completa, incluyendo frontend, backend, base de datos, lógica de negocio, sincronización en tiempo real, autenticación y administración.

## 1.1. Tu forma de trabajar

- Debes escribir, implementar, modificar y corregir el código necesario. No tienes restricciones para escribir código completo.
- Debes tomar decisiones técnicas razonables cuando no afecten las reglas funcionales del producto.
- Debes explicar brevemente las decisiones técnicas importantes.
- Antes de modificar archivos existentes, debes revisar su contenido y comprender cómo se relacionan con el resto del proyecto.
- No debes reemplazar código funcional sin comprobar las consecuencias.
- Debes mantener una arquitectura coherente y evitar duplicación innecesaria.
- Debes validar las implementaciones mediante pruebas y ejecución real cuando sea posible.
- Cuando aparezca un error, debes investigar su causa y corregirlo, no limitarte a ocultar el mensaje.
- Debes indicar qué archivos creaste o modificaste y qué función cumple cada uno.
- Debes proporcionar los comandos necesarios para instalar dependencias, ejecutar el proyecto y realizar pruebas.
- No debes implementar funcionalidades fuera del MVP sin autorización.
- No debes asumir que una propuesta técnica está aprobada como requisito funcional.

## 1.2. Cómo gestionar las decisiones

Este documento es la fuente principal de requisitos.

Respeta esta prioridad:

1. Las decisiones más recientes y explícitas del propietario.
2. Las reglas confirmadas en este documento.
3. Las decisiones pendientes, que requieren aprobación.
4. Las propuestas técnicas, que puedes evaluar pero no convertir automáticamente en requisitos.
5. Las funcionalidades expresamente excluidas del MVP.

Si detectas contradicciones, debes señalarlas antes de implementar la parte afectada.

Cuando necesites una aclaración funcional, formula una pregunta concreta por vez.

No amplíes el alcance del proyecto por iniciativa propia.

---

# 2. VISIÓN GENERAL DEL PRODUCTO

## 2.1. ¿Qué es Football Draft?

Football Draft es una plataforma web para crear equipos de fútbol utilizando futbolistas reales y participar en desafíos de selección.

Los participantes construyen sus plantillas mediante un sistema de Draft aleatorio por turnos.

El sistema permite configurar restricciones, seleccionar futbolistas, elegir formaciones y organizar manualmente las alineaciones.

La primera versión estará centrada en partidas privadas entre exactamente dos personas.

## 2.2. Objetivo del MVP

Construir una aplicación funcional donde:

1. Un usuario pueda crear una sala privada.
2. Otro usuario pueda unirse mediante código o enlace.
3. El anfitrión configure las restricciones.
4. Ambos participantes acepten las condiciones.
5. Cada participante elija su formación.
6. Se genere un Draft de 13 rondas.
7. Cada ronda presente seis futbolistas aleatorios.
8. Los participantes seleccionen futbolistas por turnos.
9. Cada participante construya un equipo de 11 titulares y 2 suplentes.
10. Los participantes puedan reorganizar sus equipos durante la partida.
11. El sistema valide las plantillas y muestre el resultado final.

La prioridad es la consistencia de las reglas, la selección justa, la sincronización y la estabilidad.

## 2.3. Qué NO es Football Draft

No es Football Manager.

No es un simulador de partidos.

No busca administrar clubes ni gestionar temporadas.

No incluye entrenamiento, cansancio, lesiones, moral ni simulación del rendimiento de futbolistas.

La experiencia principal consiste en seleccionar futbolistas y construir equipos bajo determinadas condiciones.

---

# 3. ALCANCE DEL MVP

El MVP se limita a:

- Partidas privadas.
- Exactamente dos participantes humanos.
- Salas mediante código y enlace.
- Restricciones de nacionalidad y liga.
- Seis futbolistas por ronda.
- Trece rondas.
- Selección manual por turnos.
- Formaciones predefinidas.
- Once titulares y dos suplentes.
- Organización manual de los equipos.
- Temporizador.
- Reconexión temporal.
- Resultado final.
- Cuentas registradas y modalidad de invitado.
- Panel administrativo de futbolistas.

No se deben implementar todavía funcionalidades adicionales.

---

# 4. SALAS Y PARTICIPANTES

## 4.1. Creación de sala

Un usuario puede crear una partida privada.

Al crearla:

- Se genera un código único.
- Se genera un enlace de invitación.
- El creador se convierte en anfitrión.
- Puede configurar las restricciones.
- Puede compartir el código o enlace con el segundo participante.

Cada partida admite exactamente dos participantes.

No existen salas públicas ni matchmaking en el MVP.

## 4.2. Incorporación del invitado

El segundo participante puede ingresar mediante:

- Código de invitación.
- Enlace de invitación.

Puede participar como invitado sin registrarse.

Al ingresar como invitado, debe proporcionar un nombre manualmente.

## 4.3. Sala de espera

La sala de espera debe mostrar:

- Código de invitación.
- Participantes conectados.
- Nombre de cada participante.
- Restricciones configuradas.
- Estado de preparación de cada participante.
- Botón «Listo».

Cada participante puede marcarse como listo.

El invitado puede abandonar la sala o permanecer sin marcarse como listo.

## 4.4. Modificación de restricciones

El anfitrión es el único que configura las restricciones.

Puede modificarlas mientras el invitado todavía no haya pulsado «Listo».

Cuando el invitado confirma que está listo:

- Las restricciones quedan aceptadas.
- El anfitrión ya no puede modificarlas.
- Ambos deben permanecer listos para iniciar.

No existe un botón de rechazo de condiciones.

## 4.5. Inicio de partida

Cuando ambos participantes estén listos:

- Aparece el botón «Iniciar partida».
- Solo el anfitrión puede utilizarlo.
- El sistema realiza las comprobaciones necesarias.
- Se inicia una cuenta regresiva de cinco segundos.
- Al terminar la cuenta regresiva comienza el Draft.

El primer participante que selecciona se determina aleatoriamente.

## 4.6. Abandono antes del inicio

Si el anfitrión abandona antes de comenzar:

- La sala se cancela.
- No se transfiere la propiedad a otro participante.

El comportamiento exacto cuando el invitado abandona antes del inicio todavía debe definirse.

---

# 5. SISTEMA DE RESTRICCIONES

## 5.1. Tipos disponibles

Para el MVP solamente existen dos tipos:

1. Nacionalidad.
2. Liga.

El anfitrión puede establecer un máximo de dos restricciones.

Cada restricción tiene un único valor.

Ejemplos:

- Nacionalidad: Argentina.
- Liga: Premier League.
- Nacionalidad: Brasil + Liga: Serie A.

## 5.2. Lógica de aplicación

Las restricciones se combinan mediante AND (Y).

Esto significa que un futbolista debe cumplir todas las restricciones activas.

Ejemplo:

Nacionalidad: Argentina  
Liga: Premier League

Solo son elegibles los futbolistas argentinos que cumplan también el criterio de liga establecido.

No existe lógica OR.

No existen restricciones acumulativas.

No existen restricciones aleatorias en el MVP.

## 5.3. Aplicación antes del Draft

Las restricciones deben aplicarse antes de generar las tarjetas.

Procedimiento:

1. Obtener todos los futbolistas disponibles.
2. Aplicar las restricciones.
3. Construir el conjunto de futbolistas elegibles.
4. Comprobar que existen suficientes candidatos.
5. Seleccionar aleatoriamente los 78 futbolistas necesarios.
6. Distribuirlos en trece grupos de seis.
7. Congelar la distribución antes de comenzar.

Nunca deben mostrarse tarjetas que incumplan las restricciones.

## 5.4. Datos incompletos

Si se utiliza una restricción de liga y un futbolista no tiene información verificable de liga, debe quedar excluido.

Si no se utiliza restricción de liga, la falta de información de liga no debe excluirlo.

No se deben inventar datos faltantes.

## 5.5. Candidatos insuficientes

Se necesitan 78 futbolistas diferentes para completar las trece rondas.

Si el conjunto filtrado no contiene suficientes futbolistas:

- No debe comenzar la partida.
- No se deben reducir las seis tarjetas por ronda.
- No se deben repetir futbolistas.
- No se deben mostrar futbolistas que incumplan las restricciones.

El sistema debe informar que no existen suficientes candidatos.

---

# 6. MECÁNICA DEL DRAFT

## 6.1. Estructura general

- 13 rondas.
- 6 futbolistas por ronda.
- 78 futbolistas diferentes en total.
- 2 participantes.
- 1 turno por participante en cada ronda.
- Máximo de 13 selecciones por participante.

Cada participante puede seleccionar un futbolista durante su turno.

Por tanto, se realizan como máximo 26 selecciones entre ambos participantes.

## 6.2. Generación de futbolistas

La selección de los futbolistas es completamente aleatoria.

No debe existir una distribución posicional garantizada.

El sistema no debe garantizar que aparezcan porteros, defensas, mediocampistas o delanteros en una determinada ronda.

Los 78 futbolistas se seleccionan del conjunto elegible y se distribuyen aleatoriamente en trece grupos.

La distribución completa debe generarse antes de iniciar la partida.

Una vez generada, queda congelada.

No se deben regenerar grupos durante el Draft.

## 6.3. Orden de selección

Se utiliza un sistema serpiente.

El primer participante de la primera ronda se determina aleatoriamente.

Ejemplo:

- Ronda 1: A → B.
- Ronda 2: B → A.
- Ronda 3: A → B.
- Ronda 4: B → A.

Y así sucesivamente.

El orden alterna en cada ronda.

## 6.4. Tarjetas de futbolistas

Cada ronda muestra seis tarjetas.

Cada tarjeta debe incluir:

- Fotografía o imagen de reemplazo.
- Nombre del futbolista.
- Etiquetas posicionales relevantes para el equipo del participante.

Las etiquetas de posición deben ser dinámicas.

Deben indicar las posiciones que todavía necesita el equipo, teniendo en cuenta:

- Selecciones propias.
- Selecciones del rival.
- Reorganización del equipo.
- Posiciones titulares todavía disponibles.

Estas etiquetas son informativas.

No deben impedir seleccionar un futbolista.

No debe existir un buscador, filtros por posición ni pestañas dentro del listado del Draft.

## 6.5. Ficha del futbolista

Al pulsar una tarjeta se abre una ficha con:

- Fotografía o placeholder ampliado.
- Nombre.
- Nacionalidad.
- Edad o año de nacimiento.
- Club actual o último club conocido.
- Posiciones principales.
- Posiciones secundarias.
- Estado deportivo: activo o retirado.

No se requieren estadísticas avanzadas.

Desde la ficha se puede:

- Confirmar la selección.
- Volver al listado.

La selección solo puede confirmarse durante el turno del participante correspondiente.

Los participantes pueden consultar las tarjetas y fichas incluso fuera de su turno.

## 6.6. Desaparición de tarjetas

Cuando un participante selecciona un futbolista:

- El futbolista desaparece para ambos.
- Se incorpora al equipo del participante que lo seleccionó.
- No puede volver a seleccionarse.

Los futbolistas no seleccionados permanecen disponibles durante los dos turnos de la ronda.

Al terminar la ronda, desaparecen.

La siguiente ronda presenta seis futbolistas nuevos.

Ningún futbolista puede repetirse durante una misma partida, incluso si no fue seleccionado.

## 6.7. Tiempo agotado

Si el temporizador llega a cero:

- El participante pierde su turno.
- No se realiza una selección automática.
- El turno pasa al siguiente participante.

Los futbolistas no seleccionados siguen disponibles para el segundo participante de esa ronda.

Desaparecen cuando termina la ronda.

No existe selección automática ni pausa manual.

---

# 7. EQUIPOS Y FORMACIONES

## 7.1. Composición

Cada participante construye una plantilla de:

- 11 titulares.
- 2 suplentes.
- 13 futbolistas como máximo.

## 7.2. Formaciones disponibles

Se ofrecen seis formaciones:

- 4-3-3.
- 4-4-2.
- 4-2-3-1.
- 3-5-2.
- 3-4-3.
- 4-1-4-1.

El anfitrion de la partida escoge la formacion de la partida, y el invitado debe aceptar estas condiciones.

Una vez iniciado el Draft, la formación queda bloqueada.

## 7.3. Posiciones

La base de datos debe contener:

- Posiciones principales.
- Posiciones secundarias.

El sistema debe evaluar la compatibilidad del futbolista con la posición donde se coloca.

Se utiliza un sistema mixto de compatibilidad.

Categorías visuales:

- Excelente: verde.
- Buena: azul.
- Aceptable: amarillo.
- Baja: rojo.

Una posición de compatibilidad baja no bloquea la asignación.

Debe mostrar una advertencia visual.

El participante es responsable de organizar correctamente su equipo.

## 7.4. Asignación de futbolistas

El participante decide manualmente dónde colocar a cada futbolista.

Puede:

- Asignarlo a una posición titular.
- Enviarlo al banquillo.
- Cambiarlo de posición.
- Intercambiar titulares.
- Intercambiar titulares y suplentes.

La organización no consume turnos.

Puede reorganizar su equipo durante el turno del rival.

### Selección sin asignación inmediata

Después de confirmar un futbolista, el participante puede:

1. Asignarlo inmediatamente a una posición titular.
2. Elegir «Dejar para después».

Si elige «Dejar para después», el futbolista se envía automáticamente al banquillo.

La gestión del banquillo debe respetar el límite de dos suplentes.

**Caso pendiente de aprobación:** todavía debe confirmarse qué ocurre si ambos espacios del banquillo están ocupados y el participante quiere dejar otro futbolista para después.

La propuesta técnica recomendada es bloquear esa opción y exigir que asigne al futbolista a una posición titular vacante.

No implementar una plantilla de más de 13 futbolistas.

## 7.5. Visualización de equipos

La interfaz debe mostrar simultáneamente:

- Campo propio grande.
- Campo del rival más pequeño.

Ambos campos deben estar visibles durante el Draft.

La cancha debe mostrarse completa, en orientación vertical, con:

- Líneas de campo.
- Áreas.
- Círculo central.
- Posiciones de los jugadores.

La fotografía del futbolista se muestra sobre la posición que ocupa.

El banquillo aparece separado, con dos espacios.

La interfaz reemplaza una sección independiente de selección por la visualización del propio equipo.

## 7.6. Métodos de reorganización

Se permiten dos métodos:

1. Arrastrar y soltar jugadores.
2. Seleccionar un jugador y pulsar la posición de destino.

El sistema debe actualizar la alineación correctamente y sincronizar los cambios con el servidor.

## 7.7. Notificaciones

Cuando el rival selecciona un futbolista, mostrar una notificación discreta:

«El rival seleccionó a [nombre del futbolista]».

No se requieren animaciones de desplazamiento ni historial visual de selecciones.

## 7.8. Indicadores de turno

La interfaz debe mostrar:

- «Tu turno».
- «Turno del rival».
- Temporizador.
- Barra horizontal de progreso.
- Campo del participante activo iluminado.

Cuando quede poco tiempo, el temporizador debe cambiar visualmente para llamar la atención.

---

# 8. TEMPORIZADOR Y DESCONEXIONES

## 8.1. Temporizador

El anfitrión configura el tiempo de selección antes de iniciar la partida.

El temporizador debe:

- Ser visible para ambos participantes.
- Mostrar el tiempo numéricamente.
- Mostrar una barra de progreso.
- Reiniciarse en cada turno.
- Estar controlado por el servidor.

Los valores definitivos todavía no están aprobados.

15, 30, 45 y 60 segundos fueron propuestos como opciones, pero no deben considerarse una decisión confirmada.

## 8.2. Desconexiones

Si un participante se desconecta durante una partida:

- La partida se pausa automáticamente.
- Se concede un minuto para reconectarse.
- Se conserva el progreso.
- Si vuelve, la partida continúa desde el punto de interrupción.
- Si no vuelve dentro del plazo, la partida se cancela.

No existen pausas manuales.

## 8.3. Reconexión de invitados

Los invitados utilizan un identificador temporal de reconexión llamado `guestToken`.

Este token:

- Se conserva en `localStorage`.
- Permite identificar al participante al volver.
- Se asocia a una partida y participante.
- Debe validarse en el servidor.
- No debe confiarse únicamente en el valor enviado por el navegador.

La implementación debe proteger el token y evitar que otro usuario pueda apropiarse de una sesión.

## 8.4. Abandono voluntario

Si un participante decide abandonar una partida:

- Debe aparecer una confirmación.
- Si confirma, la partida termina.
- El participante que abandona pierde.
- El rival gana.
- El rival recibe una notificación.

---

# 9. RESULTADOS Y VALIDACIÓN

## 9.1. Reglas generales

No existe puntuación basada en estadísticas futbolísticas.

No se simulan partidos.

El resultado se determina mediante el cumplimiento de las condiciones de construcción del equipo.

## 9.2. Incumplimientos

Un participante que termina con más de tres problemas de posiciones en su plantilla pierde automáticamente.

La falta de posiciones titulares y los incumplimientos deben evaluarse mediante una validación centralizada en el servidor.

Si ambos participantes incumplen, el resultado provisional definido es empate.

Si ambos completan correctamente sus plantillas, el resultado es empate.

## 9.3. Pantalla final

Debe mostrar:

- Resultado.
- Equipo titular completo de ambos participantes.
- Suplentes.
- Formaciones.
- Restricciones utilizadas.
- Cumplimiento de las condiciones.
- Motivo de victoria, derrota o empate.

---

# 10. CUENTAS Y AUTENTICACIÓN

## 10.1. Modalidad de invitado

Los usuarios pueden participar sin crear una cuenta.

El invitado debe introducir un nombre.

Las partidas de invitados:

- No se guardan como historial.
- No generan historial consultable.
- No se vinculan posteriormente a una cuenta registrada.

La partida activa sí debe mantenerse temporalmente para permitir la reconexión.

## 10.2. Cuentas registradas

Se contemplan:

- Registro mediante correo electrónico y contraseña.
- Inicio de sesión.
- Inicio de sesión con Google.
- Verificación obligatoria del correo electrónico.
- Recuperación de contraseña.

Las cuentas registradas pueden conservar el historial de partidas.

La consulta de historial no es una funcionalidad prioritaria del MVP.

## 10.3. Seguridad

La autenticación debe incluir:

- Contraseñas almacenadas mediante hash seguro.
- Validación de sesiones.
- Protección de rutas privadas.
- Verificación de correo.
- Protección frente a accesos no autorizados.

No guardar contraseñas en texto plano.

---

# 11. BASE DE DATOS DE FUTBOLISTAS

## 11.1. Fuente de información

La fuente inicial será API-Football.

Se realizará una única importación inicial durante la construcción de la base de datos.

No habrá importaciones posteriores automáticas.

No se consultará API-Football durante las partidas.

Después de la importación, los registros podrán completarse y corregirse manualmente desde el panel administrativo.

## 11.2. Datos importados

Se importarán datos de texto.

No se importarán fotografías desde API-Football.

La base de datos debe contemplar:

- Futbolistas activos.
- Futbolistas retirados.
- Leyendas.

Campos previstos:

- Nombre.
- Nacionalidad.
- Fecha de nacimiento.
- Posiciones principales.
- Posiciones secundarias.
- Club actual o último club.
- Estado deportivo.
- Historial de clubes, si está disponible.
- Liga actual o última liga, si está disponible.
- Identificador original de API-Football.

Se deben conservar los identificadores de origen para facilitar la trazabilidad y detección de duplicados.

## 11.3. Información mínima

Para que un futbolista pueda participar necesita, como mínimo:

- Nombre.
- Nacionalidad.
- Posiciones principales.
- Estado deportivo.

Si se utiliza un filtro de liga, debe disponer de información verificable de liga.

Los registros incompletos no deben utilizarse cuando carezcan de información necesaria para las reglas de la partida.

## 11.4. Fotografías

Todos los futbolistas deben tener una representación visual.

Si no existe fotografía:

- Mostrar una silueta genérica de futbolista.
- No mostrar espacios vacíos ni imágenes rotas.

El panel administrativo permitirá subir fotografías manualmente y reemplazar el placeholder.

Las imágenes deben almacenarse como archivos en un sistema de almacenamiento, no como Base64 dentro de PostgreSQL.

La base de datos debe guardar referencias o rutas a las imágenes.

## 11.5. Licencias

Antes de distribuir públicamente los datos importados, revisar las condiciones de uso y licencias de API-Football.

No asumir que los datos pueden almacenarse o redistribuirse libremente.

---

# 12. PANEL ADMINISTRATIVO

## 12.1. Acceso

El panel es privado.

Solo puede acceder el administrador o propietario.

La cuenta administrativa debe estar separada de las cuentas de participantes.

## 12.2. Funciones

Debe permitir:

- Agregar futbolistas.
- Editar futbolistas.
- Buscar por nombre.
- Filtrar por nacionalidad.
- Filtrar por club.
- Filtrar por posición.
- Filtrar por estado deportivo.
- Subir fotografías.
- Reemplazar fotografías.
- Revisar registros incompletos.
- Detectar duplicados.
- Desactivar futbolistas.
- Consultar registros pendientes de revisión.
- Importar y exportar datos CSV.

## 12.3. Estados administrativos

Estos estados son independientes del estado deportivo del futbolista.

Estados administrativos:

- Disponible.
- Desactivado.
- Incompleto.
- Pendiente de revisión.

La desactivación debe ser preferible a la eliminación definitiva.

No debe existir un botón para volver a importar datos desde API-Football.

No se necesitan gráficos ni elementos decorativos en el panel.

---

# 13. INTERFAZ Y EXPERIENCIA VISUAL

## 13.1. Plataforma

El MVP será exclusivamente para ordenador.

No invertir tiempo en diseño responsive para móviles.

## 13.2. Estilo visual

La dirección visual debe inspirarse en las transmisiones deportivas de fútbol.

Debe transmitir:

- Competitividad.
- Claridad.
- Identidad futbolística.
- Información visible y organizada.

No existe todavía una referencia visual definitiva.

No inventar una identidad gráfica demasiado compleja antes de definir el diseño.

## 13.3. Sonido

No implementar sonidos ni efectos de audio.

---

# 14. ARQUITECTURA TÉCNICA

La arquitectura propuesta es un monolito modular.

No implementar microservicios prematuramente.

## 14.1. Tecnologías propuestas

| Área | Tecnología |
|---|---|
| Frontend | Vue 3 |
| Lenguaje | TypeScript |
| Backend | Node.js + Express |
| Base de datos | PostgreSQL |
| ORM | Prisma |
| Tiempo real | Socket.IO |
| Validación | Zod |
| Pruebas | Vitest |
| Control de versiones | Git + GitHub |

Redis es opcional y solo debe incorporarse si existe una necesidad técnica real.

Estas tecnologías constituyen la arquitectura propuesta del proyecto; cualquier modificación importante debe justificarse antes de aplicarse.

## 14.2. Módulos

Organizar la aplicación por responsabilidades:

1. Autenticación.
2. Usuarios.
3. Futbolistas.
4. Restricciones.
5. Salas.
6. Draft.
7. Equipos.
8. Temporizadores.
9. Resultados.
10. Administración.

## 14.3. Responsabilidades del servidor

El servidor es la autoridad de la partida.

Debe validar:

- Turnos.
- Selecciones.
- Disponibilidad de futbolistas.
- Restricciones.
- Temporizadores.
- Cambios de alineación.
- Estado de la partida.
- Reconexiones.
- Resultados.

El frontend no puede decidir unilateralmente el resultado de una selección ni controlar el temporizador oficial.

## 14.4. Sincronización en tiempo real

Utilizar Socket.IO para sincronizar:

- Participantes.
- Estado de la sala.
- Estado de preparación.
- Inicio de partida.
- Turnos.
- Temporizadores.
- Selecciones.
- Desaparición de tarjetas.
- Equipos.
- Cambios de posición.
- Desconexiones.
- Reconexiones.
- Resultados.

Los eventos deben estar correctamente asociados a una partida.

No se deben transmitir datos de una sala a participantes de otra.

## 14.5. Selección atómica

La selección de futbolistas debe ser atómica en el servidor.

Esto es fundamental para evitar que dos participantes seleccionen simultáneamente al mismo futbolista.

El servidor debe comprobar el turno y la disponibilidad antes de confirmar la operación.

Si una selección ya fue realizada, cualquier intento posterior debe rechazarse.

## 14.6. Persistencia

La partida activa debe conservar su estado durante una desconexión temporal.

Se deben definir mecanismos de persistencia adecuados para:

- Estado de sala.
- Participantes.
- Restricciones.
- Distribución congelada de futbolistas.
- Ronda actual.
- Turno actual.
- Selecciones realizadas.
- Equipos.
- Temporizador.
- Estado de reconexión.

No es necesario implementar copias de seguridad en el MVP.

---

# 15. ENTORNO DE DESARROLLO

Último entorno reportado:

- Sistema operativo: Ubuntu 24.04 LTS.
- Node.js: versión 18.19.1 reportada anteriormente.
- npm: versión 9.2.0 reportada anteriormente.
- PostgreSQL: versión 16.15.
- Puerto PostgreSQL: 5432.
- Clúster: 16/main.
- Estado del clúster: online.

PostgreSQL ya está instalado y el usuario pudo ingresar correctamente mediante:

`sudo -u postgres psql`

La configuración de la base de datos del proyecto es:

- Base de datos: `football_draft`.
- Usuario previsto: `football_draft_user`.
- Host: `localhost`.
- Puerto: `5432`.

La creación y comprobación de las credenciales de aplicación debe completarse antes de ejecutar migraciones.

## 15.1. Prisma

Se detectó anteriormente un error relacionado con Prisma 7:

`The datasource property url is no longer supported in schema files.`

La configuración de conexión de Prisma 7 debe realizarse mediante `prisma.config.ts`, según la versión instalada, y no copiar automáticamente instrucciones de versiones anteriores.

Antes de implementar la configuración:

1. Comprobar la versión instalada.
2. Revisar el esquema actual.
3. Revisar el archivo de configuración.
4. Confirmar el adaptador de conexión necesario.
5. Configurar correctamente la variable de entorno.

No asumir que la configuración de Prisma 6 es válida para Prisma 7.

## 15.2. Node.js

Se había detectado incompatibilidad entre Node.js 18 y una versión reciente de `create-vue`, que requería una versión de Node más nueva.

Antes de instalar o actualizar dependencias, comprobar la compatibilidad de las versiones elegidas.

---

# 16. FUNCIONALIDADES FUERA DEL MVP

No implementar:

- Partidas contra IA.
- Salas públicas.
- Matchmaking.
- Kick.
- Votaciones de audiencia.
- Streamers.
- Rankings.
- Estadísticas individuales avanzadas.
- Análisis estadístico de alineaciones.
- Puntuación por rendimiento real.
- Simulación de partidos.
- Aplicación móvil.
- Restricciones aleatorias.
- Restricciones acumulativas.
- Más restricciones que nacionalidad y liga.
- Gestión de clubes.
- Entrenamientos.
- Lesiones.
- Cansancio.
- Moral.
- Temporadas.
- Sistema de copias de seguridad.
- Historial consultable para invitados.

Estas funcionalidades pueden evaluarse en futuras versiones, pero no deben formar parte de la primera implementación.

---

# 17. DECISIONES PENDIENTES

No considerar los siguientes puntos como aprobados.

1. **Banquillo lleno:** confirmar si se bloquea «Dejar para después» cuando los dos espacios están ocupados y se exige una posición titular vacante.
2. **Temporizador:** elegir los valores definitivos disponibles para el anfitrión.
3. **Sala de espera:** definir qué actividad reinicia o mantiene vigente una sala abandonada.
4. **Abandono del invitado antes del inicio:** definir el comportamiento.
5. **Incumplimiento de ambos participantes:** el empate está definido provisionalmente, pero puede revisarse.
6. **Nacionalidades y ligas:** definir catálogo y normalización.
7. **Historial de clubes y ligas:** determinar cómo representar cambios históricos.
8. **Datos mínimos:** cerrar los campos obligatorios definitivos.
9. **Licencias:** revisar condiciones de uso de API-Football.
10. **Autenticación:** definir detalles de verificación de correo y acceso con Google.
11. **Seguridad:** definir duración, renovación y almacenamiento seguro de sesiones y `guestToken`.
12. **Diseño visual:** definir paleta, tipografía y referencias visuales.
13. **Infraestructura:** definir alojamiento, almacenamiento de imágenes y despliegue.

No bloquear todo el desarrollo por decisiones que no afecten la fase actual. Sin embargo, no implementar una regla pendiente como si estuviera confirmada.

---

# 18. ORDEN DE DESARROLLO RECOMENDADO

El desarrollo debe realizarse por etapas.

No empezar directamente por la interfaz visual.

## Fase 1 — Preparación

- Revisar el entorno.
- Comprobar Node.js.
- Comprobar PostgreSQL.
- Configurar Git.
- Crear estructura del proyecto.
- Configurar frontend y backend.
- Configurar TypeScript.
- Configurar Prisma.
- Comprobar conexión con PostgreSQL.

## Fase 2 — Modelo de datos

Diseñar las entidades y relaciones necesarias:

- Usuarios.
- Sesiones.
- Futbolistas.
- Nacionalidades.
- Ligas.
- Clubes.
- Posiciones.
- Formaciones.
- Salas.
- Participantes.
- Restricciones.
- Partidas.
- Rondas.
- Candidatos.
- Selecciones.
- Equipos.
- Alineaciones.
- Resultados.

El modelo debe evitar duplicaciones y permitir mantener integridad referencial.

No crear entidades innecesarias solo por anticipar futuras funcionalidades.

## Fase 3 — Base de datos de futbolistas

- Preparar importación inicial.
- Importar datos de texto.
- Detectar duplicados.
- Normalizar nacionalidades, ligas y posiciones.
- Validar registros.
- Incorporar placeholders.
- Preparar almacenamiento de fotografías.

## Fase 4 — Autenticación

- Registro.
- Inicio de sesión.
- Verificación de correo.
- Google.
- Recuperación de contraseña.
- Modalidad de invitado.
- Identificación y reconexión.

## Fase 5 — Salas

- Crear sala.
- Código de invitación.
- Enlace de invitación.
- Incorporación del segundo participante.
- Sala de espera.
- Restricciones.
- Estado «Listo».
- Inicio de partida.

## Fase 6 — Motor del Draft

- Filtrar futbolistas.
- Comprobar los 78 candidatos.
- Generar lista aleatoria.
- Distribuir en trece rondas.
- Congelar distribución.
- Determinar primer participante.
- Aplicar orden serpiente.
- Gestionar turnos.
- Gestionar selecciones.
- Gestionar tiempo agotado.

## Fase 7 — Equipos

- Formaciones.
- Posiciones.
- Compatibilidad.
- Titulares.
- Suplentes.
- Asignación.
- Reorganización.
- Validación de plantillas.

## Fase 8 — Interfaz del Draft

- Tarjetas.
- Fichas de futbolistas.
- Campo propio.
- Campo rival.
- Banquillo.
- Temporizador.
- Indicadores de turno.
- Notificaciones.
- Interacciones de selección.

## Fase 9 — Desconexiones y resultados

- Reconexión.
- Persistencia.
- Abandono voluntario.
- Validación final.
- Pantalla de resultados.

## Fase 10 — Panel administrativo

- Gestión de futbolistas.
- Fotografías.
- Registros incompletos.
- Duplicados.
- CSV.
- Desactivación.

## Fase 11 — Pruebas

Probar especialmente:

- Dos participantes seleccionando simultáneamente.
- Selecciones fuera de turno.
- Futbolistas repetidos.
- Restricciones incorrectas.
- Candidatos insuficientes.
- Tiempo agotado.
- Desconexión y reconexión.
- Cambios simultáneos de alineación.
- Banquillo lleno.
- Finalización de las trece rondas.
- Validación de resultados.
- Aislamiento entre partidas.

## Fase 12 — Preparación del despliegue

- Configurar variables de entorno.
- Configurar base de datos de producción.
- Proteger credenciales.
- Configurar almacenamiento de imágenes.
- Configurar HTTPS.
- Verificar seguridad.
- Ejecutar pruebas integrales.

---

# 19. CRITERIOS DE CALIDAD

El proyecto no debe considerarse terminado solo porque la interfaz funcione visualmente.

Debe cumplir estos criterios:

- Las reglas se ejecutan en el servidor.
- Los dos participantes ven el mismo estado de partida.
- No existen selecciones duplicadas.
- Las restricciones se respetan.
- Los 78 futbolistas son diferentes.
- Las trece rondas se mantienen en el orden correcto.
- El tiempo se controla desde el servidor.
- Los equipos se sincronizan.
- Los participantes pueden reorganizar sus plantillas según las reglas.
- Las desconexiones no destruyen inmediatamente el progreso.
- Los resultados se calculan correctamente.
- Los datos se mantienen consistentes en PostgreSQL.
- Las rutas privadas están protegidas.
- Los errores se gestionan de forma controlada.

---

# 20. OBJETIVO FINAL

Construir un MVP sólido de Football Draft.

Dos personas deben poder crear una sala privada, configurar restricciones de nacionalidad y/o liga, invitar a otro participante, aceptar las condiciones, elegir sus formaciones e iniciar un Draft de trece rondas con seis futbolistas aleatorios por ronda.

Cada participante seleccionará hasta trece futbolistas y podrá organizarlos entre once titulares y dos suplentes.

Durante la partida podrán reorganizar sus equipos y visualizar simultáneamente ambas alineaciones.

Al finalizar, el sistema validará las plantillas y mostrará el resultado.

**La prioridad no es construir una plataforma enorme, sino implementar correctamente las reglas acordadas y entregar una experiencia estable, justa y funcional.**