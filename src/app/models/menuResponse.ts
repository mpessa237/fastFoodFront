import { Categorie } from "./categorie.enum";

export interface MenuResponse {
  menuId: number;
  nom: string;
  description: string;
  image?: string;
  prix: number;
  categorie: Categorie;
  disponible: boolean;
}
