import { allItems } from '../lib/docs';
export default function sitemap() { return [{ url: 'https://docs.chatb.business/', lastModified: new Date() }, ...allItems().map((item) => ({ url: `https://docs.chatb.business/${item.slug}/`, lastModified: new Date() }))]; }
