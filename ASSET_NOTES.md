# Image assets

The starter project contained only a CleanX-branded logo and no service photography suitable for the expanded CleanXcarshine service catalogue. The expanded service, category and gallery imagery currently uses Unsplash image CDN URLs with resized/compressed query parameters. These are illustrative stock images, not documented CleanXcarshine work. Gallery labels and page copy state this explicitly; image loading has a fallback if a remote asset fails.

Before launch, replace these URLs with CleanXcarshine-owned or otherwise approved photographs, preferably served from the project or the production image host. The image mappings are centralized in `src/serviceCatalog.ts` and `src/contentData.ts`.
