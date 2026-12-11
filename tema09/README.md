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

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Después de guardar mi nombre con el tema oscuro y recargar, la página lee las cookies y aplica el tema. `document.cookie` solo enseña `nombre=…; tema=oscuro`: los atributos `max-age` (30 días en segundos), `path=/` y `SameSite=Lax` no se leen, solo se usan al escribirla. Para borrarla se vuelve a escribir vacía con `max-age=0` y el mismo `path`.

## Reflexión

La delegación funciona gracias al burbujeo: el clic en un `<li>` sube hasta la lista, así que con un solo manejador en el padre controlo todos los hijos, también los que se crean después, y no tengo que añadir ni quitar manejadores cada vez. Comprobar un formato con una expresión regular en el navegador no basta porque el usuario puede desactivar JavaScript o mandar los datos directamente al servidor: sirve para avisar rápido, pero el servidor tiene que volver a validarlo. En una cookie guardaría preferencias pequeñas y sin importancia, como el tema o el idioma. Nunca guardaría contraseñas, datos bancarios ni datos personales, porque se envían en cada petición y se pueden leer desde el navegador.

## Fuentes

- [MDN · EventTarget.addEventListener()](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [MDN · Introducción a los eventos (burbujeo y captura)](https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Events)
- [MDN · KeyboardEvent.key](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)
- [MDN · Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN · Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [regex101](https://regex101.com/)

## Uso de IA

He usado Claude (Anthropic) para orientarme con los ejercicios y revisar el código. Después lo he probado en mi equipo con Live Server, he revisado cada ejercicio con la consola abierta y he hecho las capturas yo.
