import tuerca from "@/assets/p-tuerca-eje.png.asset.json";
import tornillos from "@/assets/p-tornillos-tuerca.png.asset.json";
import acople from "@/assets/p-acople-nueva.png.asset.json";
import coupling from "@/assets/p-coupling.png.asset.json";
import eje from "@/assets/p-eje-actualizado.png.asset.json";
import bujes from "@/assets/p-bujes-bronce.png.asset.json";
import estructuras from "@/assets/s-estructura-soldada.png.asset.json";
import escaleras from "@/assets/s-escalera.png.asset.json";
import barandas from "@/assets/s-barandas.png.asset.json";
import mantenimiento from "@/assets/s-mantenimiento-reparacion.png.asset.json";
import propela from "@/assets/s-propela.png.asset.json";
import manhole from "@/assets/s-tapa-manhole.png.asset.json";

export interface CatalogItem {
  name: string;
  description: string;
  image: string;
}

export const PRODUCTS: ReadonlyArray<CatalogItem> = [
  {
    name: "Tuerca para eje",
    description: "Mecanizada a medida, con rosca de precisión para sistemas de propulsión.",
    image: tuerca.url,
  },
  {
    name: "Tornillos de acero",
    description: "Tornillería especial en acero, mecanizada según plano o muestra.",
    image: tornillos.url,
  },
  {
    name: "Acople",
    description: "Acoples mecanizados con tolerancias ajustadas para transmisión de potencia.",
    image: acople.url,
  },
  {
    name: "Coupling",
    description: "Couplings mecanizados en acero, con bridas y roscas de precisión.",
    image: coupling.url,
  },
  {
    name: "Eje",
    description: "Fabricación y mecanizado de ejes, conos y cuñeros para embarcaciones y equipos.",
    image: eje.url,
  },
  {
    name: "Bujes de bronce",
    description: "Bujes y anillos en bronce, fabricados a la medida de cada equipo.",
    image: bujes.url,
  },
];

export const SERVICES: ReadonlyArray<CatalogItem> = [
  {
    name: "Estructuras metálicas",
    description:
      "Fabricación y montaje de estructuras, plataformas, pasarelas y soportes en acero.",
    image: estructuras.url,
  },
  {
    name: "Escaleras",
    description:
      "Escaleras industriales soldadas, fabricadas a la medida de cada instalación.",
    image: escaleras.url,
  },
  {
    name: "Barandas",
    description:
      "Barandas de seguridad en tubería de acero para plataformas, pasarelas y áreas de trabajo.",
    image: barandas.url,
  },
  {
    name: "Mantenimiento y reparación",
    description:
      "Reparación de componentes de maquinaria, mantenimiento de intercambiadores de calor y trabajos para embarcaciones marítimas y fluviales.",
    image: mantenimiento.url,
  },
  {
    name: "Mantenimiento de propela",
    description: "Reparación, pulido y mantenimiento de propelas para embarcaciones.",
    image: propela.url,
  },
  {
    name: "Tapa manhole",
    description: "Fabricación de tapas manhole para tanques y recipientes.",
    image: manhole.url,
  },
];
