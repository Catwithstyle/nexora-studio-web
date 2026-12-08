import { useState } from "react";
import { useT } from "./preferencias/contexto.js";
import { ATuMedida } from "./components/ATuMedida/ATuMedida.jsx";
import { Contacto } from "./components/Contacto/Contacto.jsx";
import { DialogoDemo } from "./components/DialogoDemo/DialogoDemo.jsx";
import { Encabezado } from "./components/Encabezado/Encabezado.jsx";
import { Estilos } from "./components/Estilos/Estilos.jsx";
import { Hero } from "./components/Hero/Hero.jsx";
import { Pie } from "./components/Pie/Pie.jsx";

export default function App() {
  const [demoAbierto, setDemoAbierto] = useState(null);
  const t = useT();

  return (
    <>
      <a className="saltar" href="#contenido">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <Encabezado />
      <main id="contenido">
        <Hero />
        <Estilos alProbar={setDemoAbierto} />
        <ATuMedida />
        <Contacto />
      </main>
      <Pie />
      <DialogoDemo demo={demoAbierto} alCerrar={() => setDemoAbierto(null)} />
    </>
  );
}
