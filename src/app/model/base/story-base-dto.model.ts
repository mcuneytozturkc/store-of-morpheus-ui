import { CharacterModel } from "./character.model";

export interface StoryBaseDto {
  id: number;
  uuid: string;
  numberOfInterestedPeople: number;
  characters: CharacterModel[];
  description: string;
  price: number;
  authorUuid?: string;
  authorPenName?: string;
}
