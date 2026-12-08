# Cómo trabajar en este repo

## Ramas

- `main` es lo que está publicado. Todo lo que llega a `main` se publica en Netlify.
- Para un cambio grande, crea una rama con el tipo y un nombre corto:
  `feat/demo-gimnasio`, `fix/carrusel-celular`, `docs/readme`.
- Cambios chicos (un texto, un color) pueden ir directo a `main`.

## Commits: Conventional Commits

Los mensajes siguen [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/), el formato más usado en proyectos de GitHub. Así el historial se lee fácil y se sabe qué tipo de cambio es cada uno.

```
<tipo>(<zona opcional>): <qué hace, en presente y en minúscula>

<cuerpo opcional: por qué se hizo el cambio>
```

### Tipos

| Tipo       | Cuándo se usa                                             |
| ---------- | --------------------------------------------------------- |
| `feat`     | Algo nuevo que se ve o se usa (un demo, una sección)      |
| `fix`      | Arreglo de algo que estaba mal                            |
| `perf`     | La página carga o se mueve más rápido                     |
| `style`    | Formato del código, sin cambiar lo que hace               |
| `refactor` | Reorganizar código sin cambiar lo que hace                |
| `docs`     | README, guías, comentarios                                |
| `chore`    | Configuración, dependencias, archivos del repo            |
| `ci`       | Revisiones automáticas de GitHub                          |

### Ejemplos

```
feat(demos): agrega demo de gimnasio con reservas
fix(galeria): el carrusel ya no se traba en el celular
perf(fotos): usa copias de 300 px en las miniaturas
docs: explica cómo agregar un demo en el README
chore(deps): actualiza vite a 8.5
```

### Reglas cortas

- Un commit = un cambio. Si el mensaje necesita "y", probablemente son dos commits.
- La primera línea, de 72 caracteres o menos y sin punto final.
- Si el cambio rompe algo que ya existía, agrega `!` después del tipo: `feat!: ...`.

En esta computadora, `git commit` sin `-m` abre una plantilla con estos tipos (`.gitmessage`).

## Antes de subir

```bash
npm run lint
npm run build
```

GitHub corre las mismas dos revisiones en cada push y en cada pull request. Si fallan, sale una ✗ roja junto al commit.
