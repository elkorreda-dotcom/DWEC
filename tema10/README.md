# Tarea 10 · Cafetería con patrones

**Autor:** Reda El Qourchi · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

La «Cafetería de Reda»: una carta, un pedido con su total y un registro de avisos, repartidos en cuatro módulos (Factoría, Decorador, Singleton y Observador, organizados como MVC). Para probarla: abrir la carpeta en VS Code, pulsar **Go Live** y abrir la consola (F12).

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

La página con mi nombre y la consola después de escribir `crearBebida("cafe")`. Sale `ReferenceError: crearBebida is not defined` aunque la función existe en `bebidas.js`: lo que declara un módulo no es global, solo lo puede usar otro módulo que lo importe. La consola trabaja en el ámbito global, así que no la ve.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

La carta con mi bebida especial y mi extra, y un pedido con dos «Especial Reda». Cuesta 1,40 €: 1 € más 0,10 € por cada letra de Reda (4 letras). Con mi extra, la canela (+0,30 €), sale «Especial Reda con canela» a 1,70 €.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

El pedido después de quitar una bebida con su ×. El pedido avisa a sus cuatro observadores: `pintarPedido` repinta la lista y el total, `pintarContador` cambia el número de bebidas, `anotar` añade una línea al registro y mi `firmar` actualiza «Te atiende Reda · 2 bebidas».

## Uso de IA

He usado Claude (Anthropic) para orientarme con los ejercicios y revisar el código. Después lo he probado en mi equipo con Live Server y he revisado cada ejercicio con la consola abierta.
