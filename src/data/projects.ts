export type ProjectItem = {
  title: string;
  stack: string;
  summary: string;
  status: string;
  link?: string;
};

export const projects: ProjectItem[] = [
  {
    title: "Modelado numérico en Julia",
    stack: "Julia · DifferentialEquations.jl",
    summary: "Exploración de sistemas dinámicos y simulaciones reproducibles con foco en claridad matemática.",
    status: "En preparación"
  },
  {
    title: "Experimentos de Machine Learning",
    stack: "Python · Scikit-learn · Jupyter",
    summary: "Pruebas de pipelines clásicos para clasificación/regresión con evaluación y visualización de métricas.",
    status: "En curso"
  },
  {
    title: "Portafolio personal",
    stack: "Astro · React · tsParticles",
    summary: "Sitio sobrio de una página con animación interactiva y contenido técnico editable.",
    status: "MVP"
  }
];
