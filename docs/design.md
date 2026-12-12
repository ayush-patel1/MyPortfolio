# Portfolio design notes

## Reference review
[Ossai Emmanuel’s portfolio](https://ossai.design/) opens with a personal introduction, image compositions and a short statement of intent. Its navigation separates craft, interaction experiments, experience, biography and contact. Project thumbnails lead to dedicated narratives. The [interactions gallery](https://ossai.design/interactions), [about page](https://ossai.design/aboutme) and [Orbit case study](https://ossai.design/orbit-automations) show how the same navigation carries across page types.

The published styles use Circular Std in Book, Medium and Bold with SF Mono for annotations. White, cool gray and charcoal form the base, while individual illustrations supply brighter color. The reference also uses a Japanese visual motif and a personal letter. This edition uses Ayush’s own portrait, project imagery and engineering voice.

## Design choices
- A periwinkle portrait plate and four tinted project mounts distinguish images from the neutral page. The mono figure labels tie the pieces together.
- System sans-serif, Georgia italics and system monospace keep typography local. Body text remains selectable and headings are real HTML.
- Native links, disclosures and a labeled range control work with a keyboard. All core pages are generated as HTML. Animation is optional and the wave never starts on its own.
- Two-column project browsing becomes one column on phones. No scroll interception, mandatory intro or sticky controls cover the work.

## Site map
| Destination | Contents and next step |
| --- | --- |
| / | Introduction and résumé → four selected projects → playground → experience → contact |
| /work/neurorepurpose-ai/ | Research workflow, decisions and source |
| /work/secure-gluco/ | IoMT detection workflow and limitations |
| /work/safety-management/ | Factory safety workflow and decisions |
| /work/support2fix/ | Developer investigation workflow and decisions |
| /studio/ | Frequency experiment with a ratio slider and play/pause |
| /about/ | Biography, recognition and coding profiles |
| #contact on each page | Email, GitHub, LinkedIn and return to top |

## Wireframes
![Desktop and mobile homepage wireframes](wireframes.svg)

Case studies follow a single reading column: back link → title and summary → project artwork → project links → workflow steps → engineering decisions → next study. The playground uses the same header and footer with a single wide drawing above its controls.
