# MigraCue website

Plain HTML, built by one script. No framework, no cookies, no tracking.

- `npm run check` builds into `out/` and checks links, pictures, titles and structured data. A push to `main` does the same and publishes.
- `site.config.mjs`: address, store link, price, topics, the app cards. **Moving to another domain:** change `SITE` here and `static/CNAME`.
- `content/articles/*.md`: the guides. `[[id]]` after a sentence is a source from `content/sources.json`; `{{diagram:x}}` is drawn in `tools/figures.mjs`; `{{printable:x}}` shows a PDF from `static/printables/`.
- A new guide: add the file, a line in `content/plan.json`, its sources, and the two pictures in `static/img/scenes` and `static/img/og`.
- `content/legacy/`: the old SwiftBill privacy policy and terms at `/en/privacy/` and `/en/terms/`, because installed copies of that app link there. Not indexed.
- Rules for the text: every medical, legal or numeric statement has a source. No invented reviews, users, numbers or experts. The app is not a medical device and does not predict migraines.

The library of source texts, the proof list for every statement and the picture and PDF scripts are not in this repository (they contain other people's texts): `~/XCode/Migracue/website/work/` on the founder's Mac.
