import { Categorie } from "./categorie.enum";

export interface MenuRequest {
  nom: string;
  description: string;
  prix: number;
  categorie: Categorie;
  disponible: boolean;
}
