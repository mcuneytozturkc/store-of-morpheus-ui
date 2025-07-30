import { CharacterModel } from "../base/character.model";
import { StoryBaseDto } from "../base/story-base-dto.model";
import { TaleType } from "./tale-type.enum";

export interface Tale extends StoryBaseDto {
  taleName: string;
  taleType: TaleType;
}
