import { randomUUID } from "crypto";
import {
  Announcement,
  DownloadFile,
  EventItem,
  NewsArticle,
  StaffMember
} from "@/types/content";
import { readJsonFile, writeJsonFile } from "./data-store";

type Entity = Announcement | NewsArticle | EventItem | StaffMember | DownloadFile;

interface StoreMap<T> {
  file: string;
  sortFn?: (a: T, b: T) => number;
}

const storeMap: Record<string, StoreMap<Entity>> = {
  announcements: {
    file: "announcements.json",
    sortFn: (a, b) => new Date((b as Announcement).date).getTime() - new Date((a as Announcement).date).getTime()
  },
  news: {
    file: "news.json",
    sortFn: (a, b) => new Date((b as NewsArticle).date).getTime() - new Date((a as NewsArticle).date).getTime()
  },
  events: {
    file: "events.json",
    sortFn: (a, b) =>
      new Date((a as EventItem).date).getTime() - new Date((b as EventItem).date).getTime()
  },
  staff: {
    file: "staff.json",
    sortFn: (a, b) => (a as StaffMember).name.localeCompare((b as StaffMember).name)
  },
  downloads: {
    file: "downloads.json",
    sortFn: (a, b) => (a as DownloadFile).name.localeCompare((b as DownloadFile).name)
  }
};

async function readCollection<T extends Entity>(key: keyof typeof storeMap): Promise<T[]> {
  const config = storeMap[key];
  const data = await readJsonFile<T[]>(config.file);
  return config.sortFn ? [...data].sort(config.sortFn) : data;
}

async function writeCollection<T extends Entity>(key: keyof typeof storeMap, data: T[]) {
  const config = storeMap[key];
  await writeJsonFile(config.file, data);
}

export async function listEntities<T extends Entity>(key: keyof typeof storeMap): Promise<T[]> {
  return readCollection<T>(key);
}

export async function createEntity<T extends Entity>(
  key: keyof typeof storeMap,
  payload: Omit<T, "id">
): Promise<T> {
  const items = await readCollection<T>(key);
  const entity = { id: randomUUID(), ...payload } as T;
  items.push(entity);
  await writeCollection(key, items);
  return entity;
}

export async function updateEntity<T extends Entity>(
  key: keyof typeof storeMap,
  id: string,
  payload: Partial<Omit<T, "id">>
): Promise<T> {
  const items = await readCollection<T>(key);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new Error("Item not found");
  }
  items[index] = { ...items[index], ...payload } as T;
  await writeCollection(key, items);
  return items[index];
}

export async function deleteEntity<T extends Entity>(key: keyof typeof storeMap, id: string) {
  const items = await readCollection<T>(key);
  const filtered = items.filter((item) => item.id !== id);
  await writeCollection(key, filtered);
}

