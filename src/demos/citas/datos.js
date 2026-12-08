// Textos con { es, en }: el demo muestra el del idioma activo.
export const clinica = { nombre: "Clínica Los Laureles", ciudad: "Managua" };

export const especialidades = [
  { id: "general", nombre: { es: "Medicina general", en: "General medicine" } },
  { id: "pediatria", nombre: { es: "Pediatría", en: "Pediatrics" } },
  { id: "cardiologia", nombre: { es: "Cardiología", en: "Cardiology" } },
];

export const doctores = [
  { id: "rivas", nombre: "Dr. Andrés Rivas", especialidad: "general", foto: "doc-1", precio: 600 },
  { id: "torres", nombre: "Dra. Camila Torres", especialidad: "pediatria", foto: "doc-2", precio: 700 },
  { id: "salinas", nombre: "Dr. Mateo Salinas", especialidad: "cardiologia", foto: "doc-3", precio: 900 },
];

export const horas = ["8:00", "8:30", "9:00", "9:30", "10:00", "10:30", "14:00", "14:30", "15:00", "15:30"];

export const motivos = [
  { id: "consulta", nombre: { es: "Consulta", en: "Checkup" } },
  { id: "control", nombre: { es: "Control", en: "Follow-up" } },
  { id: "resultados", nombre: { es: "Revisar resultados", en: "Review results" } },
];

export const pasos = [
  { es: "Especialista", en: "Doctor" },
  { es: "Día y hora", en: "Date and time" },
  { es: "Tus datos", en: "Your details" },
];
