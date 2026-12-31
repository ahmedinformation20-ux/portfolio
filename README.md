# Ahmed Ibrahim, portfolio

Next.js, TypeScript and GSAP. The opening, the portrait and the moving ground are drawn with plain WebGL2.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the production version, `npm start` serves it.

## Where the content lives

Almost everything the site says is in two files. No component holds a name, a link or a date of its own.

| What | Where |
| --- | --- |
| Name, role, city, email, phone, profile links, CV | `lib/site.ts` (`site`) |
| The line under the name, the About paragraph, the Contact line | `lib/site.ts` (`site.pitch`, `site.about`, `site.contact`) |
| The three facts beside About | `lib/site.ts` (`facts`) |
| Skills groups, and the projects each group points at | `lib/site.ts` (`skills`) |
| Education and certificates | `lib/site.ts` (`education`, `certificates`) |
| Projects | `lib/projects.ts` |
| The two text sheets of the skills drawing | `lib/site.ts` (`sheets`) |

A value left as `""` is a gap the site hides: an empty profile link drops out of the contact list, an
empty `cv` takes the download buttons away, an empty `photo` shows the monogram in the hero instead.

## Add a project

1. Put its pictures in `public/work/`.
2. Copy an entry in `lib/projects.ts` and change it. Its page at `/work/<slug>` is made by itself.
3. `featured: true` gives it a full card on the home page. Without it, the project is listed under "More builds".
4. `look` holds its colours: `bg` and `fg` for the card, `glow` for the light it throws on the ground. Set `dark: true` when `bg` is a dark colour.
5. `code` and `live` are the links. Leave either as `""` and its button is left off.
6. `did` is the list of what was built. A project with no pictures, no `code` and no `did` still gets a card and a page.

A moving card needs a short silent recording, 1280 by 800 and under about 500 KB, with its first frame as the poster:

```
ffmpeg -i recording.mp4 -t 8 -an -vf "scale=1280:800,fps=30" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart name-loop.mp4
ffmpeg -i name-loop.mp4 -frames:v 1 -q:v 3 name-loop.jpg
```

Then add `clip: { src: "/work/name-loop.mp4", poster: "/work/name-loop.jpg", alt: "What it shows" }`.

## Add a certificate

1. Put its picture in `public/certificates/` (make the folder the first time).
2. In `lib/site.ts`, add it at the top of `certificates`:

```ts
{ title: "Name of the certificate", from: "Who gave it", when: "March 2027", image: { src: "/certificates/name.jpg", width: 1600, height: 1130 }, link: "https://..." },
```

`image` and `link` are optional. The certificates part shows up on the page with the first one. After six, the rest wait behind "Show all".

## Good to know

- The opening plays once per browser session, on the home page only. To see it again, open the site in a new tab. People who ask their system for less motion never see it.
- The A and the I of the monogram live in `lib/mark.ts`. The opening, the logo in the header, the favicon and the portrait placeholder all read them from there.
- The hero portrait is `public/portrait/photo.webp`, 1000 by 914, set as `site.photo`. Add a second picture of yourself as a machine at the same size in `site.photoMachine` and the pointer brings it back.
- "Start a project" writes a message and opens WhatsApp or the mail app with it. The site stores nothing.
- When the site has its own domain, set `NEXT_PUBLIC_SITE_URL` to it. On Vercel the address is picked up by itself.
- Fonts: DINish and Hubot Sans, both SIL Open Font License (`app/fonts/`). Logos: simple-icons (CC0) and devicon (MIT).
