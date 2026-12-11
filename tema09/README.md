# Tarea 9 · Laboratorio de eventos

**Autor:** Reda EL Qourchi · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Una página con seis cards, una por ejercicio: formas de enganchar un evento, teclado, captura y burbujeo, delegación, expresiones regulares y cookies. Para verla: abrir la carpeta en VS Code, pulsar **Go Live** (Live Server) y probarla con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Mi nombre en la navbar y en la pestaña, las seis cards y el ejercicio 6 con «No hay preferencias guardadas.» porque todavía no hay cookies.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

El botón `.onclick` escribe una sola línea porque la propiedad solo guarda un manejador: la segunda asignación pisa a la primera. `addEventListener` va sumando manejadores, por eso salen dos. «Solo una vez» se pulsó dos veces y solo anotó la primera (`once: true`). Con Mayús + A, `e.key` es «A» (el carácter) y `e.code` es «KeyA» (la tecla física, igual con o sin Mayús). En la casilla del código postal, `preventDefault()` cancela las letras antes de que se escriban.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar en «interior», el evento baja primero (captura: exterior → medio → interior) y luego sube (burbujeo: interior → medio). En «medio» se llama a `stopPropagation()` y «exterior» ya no se entera. `target` es siempre «interior» (donde se hizo clic) y `currentTarget` cambia: es la caja que está escuchando en cada momento. Las ideas nuevas se tachan sin tener manejador propio porque su clic sube hasta la lista `#ideas`, que es la que escucha.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

El código postal 53000 falla porque la provincia 53 no existe (de 01 a 52) y la matrícula con vocales falla porque solo admite consonantes. `^` y `$` obligan a que la expresión cubra todo el texto, no un trozo. Sin la `g`, `replace()` solo oculta el primer teléfono y `match()` devuelve la primera coincidencia con sus datos (`index`, `input`), no la lista de todas.
