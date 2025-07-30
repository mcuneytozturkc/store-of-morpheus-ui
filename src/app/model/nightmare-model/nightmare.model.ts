import { CharacterModel } from "../base/character.model";
import { StoryBaseDto } from "../base/story-base-dto.model";
import { NightmareType } from "./nightmare-type.enum";

export interface Nightmare extends StoryBaseDto {
  nightmareName: string;
  nightmareType: NightmareType;
}
