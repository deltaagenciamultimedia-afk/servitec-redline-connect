import equiterra from "@/assets/cliente-nuevo-equiterra.jpg.asset.json";
import navesco from "@/assets/cliente-nuevo-navesco.jpg.asset.json";
import serport from "@/assets/cliente-nuevo-serport.jpg.asset.json";
import buzca from "@/assets/cliente-nuevo-buzca.jpg.asset.json";
import rioGrande from "@/assets/cliente-nuevo-rio-grande.jpg.asset.json";
import astinaves from "@/assets/cliente-nuevo-astinaves.jpg.asset.json";
import reficar from "@/assets/cliente-nuevo-reficar.jpg.asset.json";
import ferroalquimar from "@/assets/cliente-ferroalquimar.jpg.asset.json";
import astivik from "@/assets/cliente-astivik.png.asset.json";
import plexa from "@/assets/cliente-plexa.jpg.asset.json";
import bavaria from "@/assets/cliente-bavaria.png.asset.json";
import ferrocortes from "@/assets/cliente-ferrocortes.png.asset.json";
import pcl from "@/assets/cliente-pcl.jpg.asset.json";

export const CLIENT_LOGOS = [
  { name: "Equiterra", src: equiterra.url },
  { name: "Navesco", src: navesco.url },
  { name: "Serport", src: serport.url },
  { name: "Buzca", src: buzca.url },
  { name: "Naviera Río Grande", src: rioGrande.url },
  { name: "Astinaves", src: astinaves.url },
  { name: "Reficar", src: reficar.url },
  { name: "Ferroalquimar", src: ferroalquimar.url },
  { name: "Astivik", src: astivik.url },
  { name: "Plexa", src: plexa.url },
  { name: "Bavaria", src: bavaria.url },
  { name: "Ferrocortes", src: ferrocortes.url },
  { name: "PCL Productos Industriales", src: pcl.url },
] as const;
