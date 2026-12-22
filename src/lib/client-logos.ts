import equiterra from "@/assets/cliente-nuevo-equiterra.jpg.asset.json";
import navesco from "@/assets/cliente-nuevo-navesco.jpg.asset.json";
import serport from "@/assets/cliente-nuevo-serport.jpg.asset.json";
import buzca from "@/assets/cliente-nuevo-buzca.jpg.asset.json";
import rioGrande from "@/assets/cliente-nuevo-rio-grande.jpg.asset.json";
import astinaves from "@/assets/cliente-nuevo-astinaves.jpg.asset.json";
import reficar from "@/assets/cliente-nuevo-reficar.jpg.asset.json";

export const CLIENT_LOGOS = [
  { name: "Equiterra", src: equiterra.url },
  { name: "Navesco", src: navesco.url },
  { name: "Serport", src: serport.url },
  { name: "Buzca", src: buzca.url },
  { name: "Naviera Río Grande", src: rioGrande.url },
  { name: "Astinaves", src: astinaves.url },
  { name: "Reficar", src: reficar.url },
] as const;