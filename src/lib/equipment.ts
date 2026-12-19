import mecanizado from "@/assets/eq-mecanizado.jpg.asset.json";
import plasma from "@/assets/eq-plasma.jpg.asset.json";
import pulidora from "@/assets/eq-pulidora.jpg.asset.json";
import soldador from "@/assets/eq-soldador.jpg.asset.json";

export interface EquipmentPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Product shots on a white background are shown whole instead of cropped. */
  contain?: boolean;
}

export interface EquipmentGroup {
  title: string;
  photos?: ReadonlyArray<EquipmentPhoto>;
  items: ReadonlyArray<{ name: string; model: string; specs: string }>;
}

export const EQUIPMENT: ReadonlyArray<EquipmentGroup> = [
  {
    title: "Mecanizado",
    photos: [
      {
        src: mecanizado.url,
        alt: "Fresado de una pieza en el centro de mecanizado",
        width: 196,
        height: 436,
      },
    ],
    items: [
      {
        name: "Centro de mecanizado CNC",
        model: "Takan TE 850Q",
        specs: "Rango de trabajo 800 × 500 × 500 mm",
      },
      {
        name: "Torno CNC",
        model: "DMTG Dalian CKE × 2000",
        specs: "Volteo sobre bancada Ø 550 mm · 2000 mm entre copa y punto · husillo Ø 90 mm",
      },
      {
        name: "Torno con visualizador electrónico",
        model: "Baoji CS6266C × 2000",
        specs: "Volteo sobre bancada Ø 660 mm · 2000 mm entre copa y punto · husillo Ø 105 mm",
      },
      {
        name: "Torno paralelo",
        model: "DMTG CW62100 × 4000",
        specs: "Volteo sobre bancada Ø 1000 mm · 4000 mm entre copa y punto · husillo Ø 130 mm",
      },
      {
        name: "Torno paralelo",
        model: "DMTG CDL6241 × 1000",
        specs: "Volteo sobre bancada Ø 400 mm · 1000 mm entre copa y punto · husillo Ø 50 mm",
      },
      {
        name: "Torno paralelo",
        model: "Imoturn Jumbo CY6266B-2000",
        specs: "Volteo sobre bancada Ø 600 mm · 2500 mm entre copa y punto · husillo Ø 90 mm",
      },
      {
        name: "Torno paralelo",
        model: "Tarnow",
        specs: "Volteo sobre bancada Ø 520 mm · 3000 mm entre copa y punto · husillo Ø 90 mm",
      },
      {
        name: "Fresadora",
        model: "Lagun FU 5",
        specs:
          "Recorrido longitudinal 56″, transversal 18″ · altura sobre mesa 19″ · mesa giratoria a 45°",
      },
      {
        name: "Cepillo limadora",
        model: "Gould & Eberhardt",
        specs:
          "Recorrido longitudinal 16″, transversal 17″ · altura máxima sobre prensa y mesa 16″",
      },
      {
        name: "Taladro semirradial",
        model: "Strands",
        specs: "Husillo Ø 1 ½″ · radio a centro 12″ · altura sobre mesa fija 25″ y giratoria 15″",
      },
    ],
  },
  {
    title: "Corte",
    photos: [
      { src: plasma.url, alt: "Mesa de corte por plasma", width: 259, height: 217 },
      {
        src: pulidora.url,
        alt: "Cortadora manual de disco",
        width: 368,
        height: 368,
        contain: true,
      },
    ],
    items: [
      { name: "Sierra eléctrica", model: "Uniz", specs: "Hasta Ø 10″" },
      {
        name: "Equipo de corte por plasma",
        model: "Hypertherm Powermax 85",
        specs: "Corte hasta 3/4″ en acero inoxidable",
      },
      { name: "Tres equipos de oxicorte", model: "Victor", specs: "Hasta 4″ de espesor" },
      { name: "Cizalla manual", model: "—", specs: "Hasta calibre 22" },
      { name: "Cortadora manual de disco", model: "DeWalt", specs: "Hasta 10″" },
    ],
  },
  {
    title: "Soldadura",
    photos: [
      { src: soldador.url, alt: "Equipo de soldadura", width: 490, height: 279, contain: true },
    ],
    items: [
      { name: "Motosoldador", model: "Miller", specs: "250 A · dos tomas de 220 V y dos de 110 V" },
      { name: "Máquina MIG", model: "Millermatic 252", specs: "250 A" },
      { name: "Equipo TIG", model: "Tweco", specs: "Soldadura TIG" },
      {
        name: "Dos máquinas para soldadura",
        model: "Lincoln Electric Idealarc",
        specs: "250 A (AC y DC) · 220 y 440 V",
      },
      {
        name: "Máquina para soldadura",
        model: "Sureweld Arc Welder",
        specs: "300 A (AC y DC) · 220 y 440 V",
      },
    ],
  },
  {
    title: "Conformado y apoyo",
    items: [
      { name: "Dobladora de tubos", model: "Taiyo Bender TB-1", specs: "Tubería hasta Ø 3″" },
      { name: "Prensa hidráulica", model: "—", specs: "50 toneladas" },
      { name: "Compresor", model: "Kaeser SM 11", specs: "110 psi · 42 pcm · 10 HP" },
      {
        name: "Herramientas manuales",
        model: "Varias",
        specs: "Mototools, pulidoras, taladros y taladros magnéticos",
      },
    ],
  },
];
