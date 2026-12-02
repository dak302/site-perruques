// Le catalogue des perruques. Pour en ajouter une : copier un bloc, changer les valeurs,
// et mettre sa photo dans public/wigs/ (puis écrire son nom dans « photo »).
//
// length_cm : longueur en centimètres
// texture   : "straight" (lisse), "wavy" (ondulée), "curly" (bouclée), "coily" (frisée)
// color     : "black", "dark-brown", "brown", "chestnut", "honey", "blonde", "red", "grey"
// price_from: prix « à partir de » en shekels, ou null pour ne pas l'afficher
// status    : "available" (en vente), "reserved" (réservée), "hidden" (cachée du site)
// photo     : nom du fichier dans public/wigs/, ou null pour l'illustration

export type Wig = {
  id: number;
  title: string;
  length_cm: number;
  texture: string;
  color: string;
  price_from: number | null;
  photo: string | null;
  status: "available" | "reserved" | "hidden";
  note: string;
};

// EXEMPLES : photos libres de droits (licence Unsplash), à remplacer par les vraies perruques de Flora Wigs.
// Crédits : 1 Katie Mukhina, 2 gabbiistudios, 3 Pau Patterson Photography, 4 Marshal Quast,
// 5 Chris Blonk, 6 Valeriia Miller — tous sur unsplash.com.
export const wigs: Wig[] = [
  { id: 1, title: "", length_cm: 50, texture: "curly", color: "red", price_from: 2600, photo: "flora-01.jpg", status: "available", note: "" },
  { id: 2, title: "", length_cm: 45, texture: "wavy", color: "honey", price_from: 2200, photo: "flora-02.jpg", status: "available", note: "" },
  { id: 3, title: "", length_cm: 50, texture: "curly", color: "chestnut", price_from: 2400, photo: "flora-03.jpg", status: "available", note: "" },
  { id: 4, title: "", length_cm: 60, texture: "wavy", color: "dark-brown", price_from: 2800, photo: "flora-04.jpg", status: "available", note: "" },
  { id: 5, title: "", length_cm: 65, texture: "straight", color: "blonde", price_from: 3000, photo: "flora-05.jpg", status: "available", note: "" },
  { id: 6, title: "", length_cm: 40, texture: "straight", color: "brown", price_from: 1900, photo: "flora-06.jpg", status: "reserved", note: "" },
];

export const visibleWigs = () => wigs.filter((w) => w.status !== "hidden");
export const wigById = (id: number) => visibleWigs().find((w) => w.id === id);
