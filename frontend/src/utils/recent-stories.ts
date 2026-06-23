export interface IRecentStory {
  id: string; // post._id or draft.uuid
  title: string;
  imageURL: string;
  tag: string;
  progress: number;
  isDraft: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "story_spark_recently_viewed";

export const getRecentStories = (): IRecentStory[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as IRecentStory[];
  } catch (error) {
    console.error("Failed to read recent stories", error);
    return [];
  }
};

export const addRecentStory = (story: Omit<IRecentStory, "updatedAt">): void => {
  try {
    const list = getRecentStories();
    const existingIndex = list.findIndex((item) => item.id === story.id);
    const updatedItem: IRecentStory = {
      ...story,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex > -1) {
      list.splice(existingIndex, 1);
    }
    list.unshift(updatedItem);

    // Limit to 20 recent stories
    const limited = list.slice(0, 20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
    
    // Dispatch custom event to notify components of changes
    window.dispatchEvent(new Event("recent_stories_changed"));
  } catch (error) {
    console.error("Failed to add recent story", error);
  }
};

export const removeRecentStory = (id: string): void => {
  try {
    const list = getRecentStories();
    const filtered = list.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new Event("recent_stories_changed"));
  } catch (error) {
    console.error("Failed to remove recent story", error);
  }
};

export const getStoryProgressLocal = (id: string): number => {
  const list = getRecentStories();
  const found = list.find((item) => item.id === id);
  return found ? found.progress : 0;
};
