import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImageService {

  private baseUrl = 'http://localhost:8082/uploads';

  
  getImageUrl(fileName: string): string {
    // Si fileName contient déjà l'URL complète, retourne-le tel quel
    if (fileName.startsWith('http')) {
      return fileName;
    }
    // Sinon, construit l'URL complète
    return `${this.baseUrl}/${fileName}`;
  }

}
