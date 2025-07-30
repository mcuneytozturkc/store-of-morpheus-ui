import { CharacterModel } from "./character.model";

export interface StoryBaseDto {
  id: number;  // JSON'da var
  numberOfInterestedPeople: number;
  characters: CharacterModel[];
  description: string;
  price: number;  // düzeltildi
}
