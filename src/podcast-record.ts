export type Source = { title: string; url: string; date?: string; doi?: string; evidence?: string; note?: string };
export type Article = {
  slug: string; category: string; title: string; summary: string; paragraphs: string[];
  related: string; url: string; seoTitle?: string; metaDescription?: string; author?: string;
  datePublished?: string; dateModified?: string; sections?: { heading: string; paragraphs: string[] }[];
  sources?: Source[]; tags?: string[]; episodeId?: string; image?: string; imageAlt?: string;
  factcheck?: { checkedAt: string; summary: string };
  video?: { title: string; description: string; thumbnailUrl: string; uploadDate: string; duration: string; contentUrl?: string; embedUrl?: string };
};
export type Episode = { number: string; show: string; title: string; description: string; url: string; id?: string; publishedAt?: string; showId?: string; articleSlug?: string };
export type PodcastRecord = { schemaVersion: 1; episode: Episode; article?: Article; transcriptSha256?: string };
const nonempty = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const https = (x: unknown) => { try { return nonempty(x) && new URL(x).protocol === 'https:' } catch { return false } };
const isoDate = (x: unknown) => nonempty(x) && /^\d{4}-\d{2}-\d{2}T/.test(x) && !Number.isNaN(Date.parse(x));
const texts = (x: unknown): x is string[] => Array.isArray(x) && x.length > 0 && x.every(nonempty);
const showIds = ['napfgespraeche', 'betreutes-fuettern', 'greenologen'];
export function validateRecord(record: PodcastRecord, path: string): PodcastRecord {
  const e = record?.episode;
  const fail = (why: string): never => { throw new Error(`${path}: ${why}`) };
  if (record?.schemaVersion !== 1 || !e || !nonempty(e.id) || !nonempty(e.number) || !nonempty(e.show) || !e.showId || !showIds.includes(e.showId) || !nonempty(e.title) || !nonempty(e.description) || !https(e.url) || !isoDate(e.publishedAt)) fail('invalid episode');
  const a = record.article;
  if (e.articleSlug && !a) fail('articleSlug without article');
  if (a) {
    if (!nonempty(a.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug) || e.articleSlug !== a.slug || a.episodeId !== e.id || a.url !== e.url || !nonempty(a.category) || !nonempty(a.title) || !nonempty(a.summary) || !nonempty(a.related) || !nonempty(a.seoTitle) || !nonempty(a.metaDescription) || !nonempty(a.author) || !isoDate(a.datePublished) || !isoDate(a.dateModified) || !texts(a.paragraphs) || !Array.isArray(a.sections) || !a.sections.every(s => nonempty(s.heading) && texts(s.paragraphs)) || !Array.isArray(a.sources) || a.sources.length === 0 || !a.sources.every(s => nonempty(s.title) && https(s.url)) || !a.factcheck || !isoDate(a.factcheck.checkedAt) || !nonempty(a.factcheck.summary) || !record.transcriptSha256 || !/^[a-f0-9]{64}$/.test(record.transcriptSha256)) fail('incomplete article or fact check');
    if (a.image && !https(a.image)) fail('image URL must be HTTPS');
    if (a.video) {
      const v = a.video;
      const embedAllowed = v.embedUrl && https(v.embedUrl) && /^https:\/\/www\.youtube-nocookie\.com\/embed\/[a-zA-Z0-9_-]{11}$/.test(v.embedUrl);
      if (!nonempty(v.title) || !nonempty(v.description) || !https(v.thumbnailUrl) || !isoDate(v.uploadDate) || !/^PT(?:\d+H)?(?:\d+M)?(?:\d+S)?$/.test(v.duration) || (v.contentUrl && !https(v.contentUrl)) || (v.embedUrl && !embedAllowed) || (!v.contentUrl && !embedAllowed)) fail('invalid video');
    }
  }
  return record;
}
