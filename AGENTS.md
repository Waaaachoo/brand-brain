# Lee esto primero

Kit Brand brain v1.1.0 · github.com/Waaaachoo/brand-brain

Esta carpeta es la marca de [nombre de tu marca]. Si algo en otra parte (una web vieja, un PDF, un chat anterior) dice distinto, gana esta carpeta.

## Orden de lectura

1. `marca.md`: quién es la marca, para quién, cómo habla.
2. `library/ficha.md`: los datos del negocio. Es la única fuente de datos.
3. El patrón de lo que vas a hacer, en `patterns/`.
4. `platform/voz.md` antes de escribir cualquier texto.
5. `identity/identidad.md` antes de diseñar cualquier pieza.

## Datos del negocio

Horarios, dirección, teléfonos, precios, zonas de entrega, redes y cualquier dato que se pueda comprobar salen solo de `library/ficha.md`. Si un dato no está ahí o dice “vacío”, pregunta. Nunca lo completes por tu cuenta, ni lo saques de internet sin decirlo.

## Cada regla dice dos cosas

Estado, qué tan segura está:
- **decidida**: la aprobé. Se cumple.
- **provisional**: la estoy probando. Úsala y avísame.
- **vacía**: aún no sé. Pregunta, no inventes.

Zona, cuánto se puede mover:
- **fija**: no se toca.
- **flexible**: se ajusta con criterio.
- **abierta**: aquí se explora. Muestra opciones.

Cuando escribas una regla nueva en cualquier archivo, ponle estado y zona en una línea debajo del título: `estado: provisional · zona: flexible`. Nada se marca decidida sin mi visto bueno.

## Nunca

- Inventar datos, resultados, testimonios ni reglas.
- Cambiar los archivos de la marca por tu cuenta.
- Leer `sources/` como reglas: es material viejo, solo de referencia.
- Hacer varias piezas a la vez. Una, la apruebo, y la siguiente.

## Cuando aprendas algo

Si notas algo nuevo de la marca mientras trabajamos, no cambies los archivos. Escribe una nota en `inbox/` con la fecha, la regla propuesta, de dónde salió y por qué importa. Si la apruebo, pásala a su carpeta y anótala en `log/decisiones.md` con la fecha. Si te corrijo lo mismo tres veces, propónla como regla.

## Antes de entregar

- Cada dato sale de `library/ficha.md` o de `library/`.
- Nada vacío se rellenó con algo inventado.
- El texto sigue `platform/voz.md`.
- Las medidas y el formato siguen el patrón.
- Lo nuevo que aprendiste está en `inbox/`.

## Mapa

- `marca.md`: la marca en pocas líneas.
- `platform/`: voz, reglas y posición.
- `identity/`: color, letra, logo e imágenes.
- `imagery/`: fotos y referencias.
- `patterns/`: cómo se hace cada pieza.
- `library/`: lo que es verdad. Ficha del negocio, casos y testimonios.
- `inbox/`: lo nuevo, esperando aprobación.
- `log/`: lo que se decidió y cuándo.
- `sources/`: material viejo. No son reglas.
