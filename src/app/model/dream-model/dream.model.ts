import { CharacterModel } from "../base/character.model";
import { StoryBaseDto } from "../base/story-base-dto.model";
import { DreamType } from "./dream-type.enum";

export interface Dream extends StoryBaseDto {
  dreamName: string;
  dreamType: DreamType;
}
