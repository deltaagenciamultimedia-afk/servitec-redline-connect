import tuerca from "@/assets/p-tuerca.jpg.asset.json";
import eje from "@/assets/p-eje-propela.jpg.asset.json";
import poleas from "@/assets/p-poleas.jpg.asset.json";
import roldanas from "@/assets/p-roldanas.jpg.asset.json";
import acople from "@/assets/p-acople.jpg.asset.json";
import bujes from "@/assets/p-bujes.jpg.asset.json";
import cnc from "@/assets/s-cnc.jpg.asset.json";
import convencional from "@/assets/s-convencional.jpg.asset.json";
import soldadura from "@/assets/s-soldadura.jpg.asset.json";
import estructuras from "@/assets/s-estructuras.jpg.asset.json";
import tanques from "@/assets/s-tanques.jpg.asset.json";
import mantenimiento from "@/assets/s-mantenimiento.jpg.asset.json";

export interface CatalogItem {
  name: string;
  description: string;
  image: string;
}

export const PRODUCTS: ReadonlyArray<CatalogItem> = [
  {
    name: "Tuerca para eje de propulsor",
    description: "Mecanizada a medida, con rosca de precisión para sistemas de propulsión.",
    image: tuerca.url,
  },
  {
    name: "Eje de cola y propela",
    description: "Fabricación y mecanizado de ejes de cola, conos y cuñeros para embarcaciones.",
    image: eje.url,
  },
  {
    name: "Poleas en fundición gris",
    description: "Fabricación y reconstrucción de poleas según plano o muestra.",
    image: poleas.url,
  },
  {
    name: "Roldanas",
    description: "Roldanas mecanizadas en acero para sistemas de izaje y transmisión.",
    image: roldanas.url,
  },
  {
    name: "Acople",
    description: "Acoples mecanizados con tolerancias ajustadas para transmisión de potencia.",
    image: acople.url,
  },
  {
    name: "Bujes de bronce",
    description: "Bujes y anillos en bronce, fabricados a la medida de cada equipo.",
    image: bujes.url,
  },
];

export const SERVICES: ReadonlyArray<CatalogItem> = [
  {
    name: "Mecanizado CNC",
    description:
      "Torno y centro de mecanizado con control numérico computarizado para piezas de alta precisión y series repetibles.",
    image: cnc.url,
  },
  {
    name: "Mecanizado convencional",
    description:
      "Torno, fresadora, taladro y cepillo para fabricar o reparar ejes, chumaceras, bujes, piñones, bridas y tornillería especial.",
    image: convencional.url,
  },
  {
    name: "Soldadura y corte",
    description:
      "Soldadura en procesos GMAW, MIG y TIG, y cortes con plasma y oxicorte en acero al carbono e inoxidable.",
    image: soldadura.url,
  },
  {
    name: "Estructuras metálicas",
    description:
      "Fabricación y montaje de pasarelas, plataformas, barandas, escaleras y soportes en general.",
    image: estructuras.url,
  },
  {
    name: "Ductos, tanques y tuberías",
    description:
      "Prefabricación, montaje y reparación de ductos, tolvas, tanques, transiciones y redes de tubería de baja y alta presión.",
    image: tanques.url,
  },
  {
    name: "Mantenimiento y reparación",
    description:
      "Reparación de componentes de maquinaria, mantenimiento de intercambiadores de calor y trabajos para embarcaciones marítimas y fluviales.",
    image: mantenimiento.url,
  },
];
