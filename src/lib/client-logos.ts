import promigas from "@/assets/cliente-promigas.jpg.asset.json";
import esenttia from "@/assets/cliente-esenttia.jpg.asset.json";
import fis from "@/assets/cliente-fis.jpg.asset.json";
import navieraCentral from "@/assets/cliente-naviera-central.jpg.asset.json";
import astinaves from "@/assets/cliente-astinaves.jpg.asset.json";
import bavaria from "@/assets/cliente-bavaria.jpg.asset.json";
import rioGrande from "@/assets/cliente-naviera-rio-grande.jpg.asset.json";
import coltugs from "@/assets/cliente-coltugs.jpg.asset.json";
import tgs from "@/assets/cliente-tgs.jpg.asset.json";
import ferrocortes from "@/assets/cliente-ferrocortes.jpg.asset.json";
import reficar from "@/assets/cliente-reficar.jpg.asset.json";

export const CLIENT_LOGOS = [
  { name: "Promigas", src: promigas.url },
  { name: "Esenttia", src: esenttia.url },
  { name: "FIS", src: fis.url },
  { name: "Naviera Central", src: navieraCentral.url },
  { name: "Astinaves", src: astinaves.url },
  { name: "Bavaria", src: bavaria.url },
  { name: "Naviera Río Grande", src: rioGrande.url },
  { name: "Coltugs", src: coltugs.url },
  { name: "TGS", src: tgs.url },
  { name: "Ferrocortes", src: ferrocortes.url },
  { name: "Reficar", src: reficar.url },
] as const;