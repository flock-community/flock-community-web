// Queries over the content collections, sorted the way the pages show them.
import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';

export type Case = CollectionEntry<'cases'>;
export type ClientCase = CollectionEntry<'clientCases'>;
export type DaySlide = CollectionEntry<'daySlides'>;
export type Edition = CollectionEntry<'editions'>;
export type Event = CollectionEntry<'events'>;
export type GallerySlide = CollectionEntry<'gallery'>;
export type Organisation = CollectionEntry<'organisations'>;
export type Person = CollectionEntry<'people'>;
export type Post = CollectionEntry<'posts'>;
export type Speaker = CollectionEntry<'speakers'>;
export type Video = CollectionEntry<'videos'>;

type Ordered = { data: { order: number } };
type Dated = { data: { date: string } };

const byOrder = (a: Ordered, b: Ordered) => a.data.order - b.data.order;
const newestFirst = (a: Dated, b: Dated) => b.data.date.localeCompare(a.data.date);

/** Entries of a collection sorted by their `order` front matter */
async function ordered<C extends CollectionKey>(name: C) {
  const entries = await getCollection(name);
  return (entries as unknown as Ordered[]).sort(byOrder) as unknown as CollectionEntry<C>[];
}

/** Pick entries by id, in the given order (unknown ids are skipped) */
export function byIds<T extends { id: string }>(entries: T[], ids: string[] = []): T[] {
  return ids.map((id) => entries.find((e) => e.id === id)).filter((e): e is T => Boolean(e));
}

export const getCases = () => ordered('cases');
export const getClientCases = () => ordered('clientCases');
export const getGallery = () => ordered('gallery');
export const getSpeakers = () => ordered('speakers');
export const getEvents = () => ordered('events');
export const getPeople = () => ordered('people');

export const getTeam = async () => (await getPeople()).filter((p) => p.data.team);
export const getOrganisations = async (kind: 'client' | 'partner') =>
  (await ordered('organisations')).filter((o) => o.data.kind === kind);
export const getDaySlides = async (series: DaySlide['data']['series']) =>
  (await ordered('daySlides')).filter((s) => s.data.series === series);
export const getEditions = async (series: Edition['data']['series']) =>
  (await ordered('editions')).filter((e) => e.data.series === series);

export const getPosts = async () => (await getCollection('posts')).sort(newestFirst);
export const getVideos = async () => (await getCollection('videos')).sort(newestFirst);

/** "/cases/wirespec" */
export const caseUrl = (entry: Case) => `/cases/${entry.id}`;
