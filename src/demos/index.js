// Registro de demos. Para agregar uno nuevo: crea su carpeta con un index.js
// igual a los demás y añádelo a esta lista. La portada y la galería lo toman solas.
// El orden de la lista es el orden en que aparecen en la página.

import { cafeteria } from "./cafeteria/index.js";
import { citas } from "./citas/index.js";
import { invitacion } from "./invitacion/index.js";
import { menu } from "./menu/index.js";
import { portafolio } from "./portafolio/index.js";
import { presentacion } from "./presentacion/index.js";
import { tienda } from "./tienda/index.js";

export const demos = [cafeteria, invitacion, tienda, citas, menu, portafolio, presentacion];
