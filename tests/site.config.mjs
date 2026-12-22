// What the shared tests (general / browser) need to know about this site.
export const site = {
  origin: 'https://guycatz.com',
  pages: [{ path: '/', lang: 'en', indexable: true }],
  notFoundPage: true,
  // axe rules switched off here, and why.
  axeOff: { 'color-contrast': 'some brand colours are below 4.5:1; changing them is a design decision' },
}
