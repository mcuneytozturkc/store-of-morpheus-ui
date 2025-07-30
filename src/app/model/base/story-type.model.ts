export enum StoryType {
  DREAM = 'Dream',
  NIGHTMARE = 'Nightmare',
  TALE = 'Tale',
}

export const StoryPlaceholders: Record<StoryType, { storyName: string; description: string }> = {
  [StoryType.DREAM]: {
    storyName: 'Name your dream...',
    description: 'Tell your dream...'
  },
  [StoryType.NIGHTMARE]: {
    storyName: 'Name your nightmare...',
    description: 'Tell your nightmare...'
  },
  [StoryType.TALE]: {
    storyName: 'Name your tale...',
    description: 'Tell your tale...'
  }
};