import tuerca from "@/assets/m-tuerca.jpg.asset.json";
import tornillos from "@/assets/m-tornillos.jpg.asset.json";
import acople from "@/assets/m-acople.jpg.asset.json";
import coupling from "@/assets/m-coupling.jpg.asset.json";
import eje from "@/assets/m-eje.jpg.asset.json";
import bujes from "@/assets/m-bujes.jpg.asset.json";
import estructuras from "@/assets/e-estructuras.jpg.asset.json";
import escaleras from "@/assets/e-escaleras.jpg.asset.json";
import barandas from "@/assets/e-barandas.jpg.asset.json";
import mantenimiento from "@/assets/e-mantenimiento.jpg.asset.json";
import propela from "@/assets/e-propela.jpg.asset.json";
import manhole from "@/assets/e-manhole.jpg.asset.json";

export interface CatalogItem {
  name: string;
  description: string;
  image: string;
}

export interface ServiceGroup {
  id: string;
  /** Short name used in lists and labels. */
  label: string;
  /** Full section heading on the services page. */
  heading: string;
  items: ReadonlyArray<CatalogItem>;
}

export const SERVICE_GROUPS: ReadonlyArray<ServiceGroup> = [
  {
    id: "mecanizado",
    label: "Mecanizado",
    heading: "Servicios de mecanizado (convencional y CNC).",
    items: [
      {
        name: "Tuerca para eje",
        description: "Mecanizada a medida, con rosca de precisión para sistemas de propulsión.",
        image: tuerca.url,
      },
      {
        name: "Tornillos de acero",
        description: "Tornillería especial mecanizada en acero, según plano o muestra.",
        image: tornillos.url,
      },
      {
        name: "Acople",
        description: "Acoples mecanizados con tolerancias ajustadas para transmisión de potencia.",
        image: acople.url,
      },
      {
        name: "Coupling",
        description: "Couplings bridados mecanizados a medida para la unión de ejes.",
        image: coupling.url,
      },
      {
        name: "Eje",
        description: "Fabricación y mecanizado de ejes a la medida de cada equipo.",
        image: eje.url,
      },
      {
        name: "Bujes de bronce",
        description: "Bujes y anillos en bronce, fabricados a la medida de cada equipo.",
        image: bujes.url,
      },
    ],
  },
  {
    id: "soldadura",
    label: "Estructuras y soldadura",
    heading: "Estructuras y elementos soldados.",
    items: [
      {
        name: "Estructuras metálicas",
        description: "Fabricación y montaje de pasarelas, plataformas y soportes en general.",
        image: estructuras.url,
      },
      {
        name: "Escaleras",
        description: "Escaleras metálicas fabricadas a medida para uso industrial.",
        image: escaleras.url,
      },
      {
        name: "Barandas",
        description: "Barandas de seguridad para plataformas, pasarelas y áreas de trabajo.",
        image: barandas.url,
      },
      {
        name: "Mantenimiento y reparación",
        description:
          "Reparación de componentes de maquinaria y trabajos para embarcaciones marítimas y fluviales.",
        image: mantenimiento.url,
      },
      {
        name: "Mantenimiento de polea",
        description: "Limpieza, recuperación y puesta a punto del componente.",
        image: propela.url,
      },
      {
        name: "Tapa manhole",
        description: "Fabricación de tapas manhole en acero para tanques y embarcaciones.",
        image: manhole.url,
      },
    ],
  },
];
