# Design notes

The site aims to be calm and readable: a cream page, navy text, and blue used sparingly for
names, headings and actions. No gradients, glows or drop shadows.

## Palette

| Token        | Hex       | Role                                |
| ------------ | --------- | ----------------------------------- |
| `--bg`       | `#fff7ea` | Page background (vanilla cream)     |
| `--surface`  | `#ffffff` | Cards and tiles                     |
| `--fg`       | `#14202e` | Body text                           |
| `--muted`    | `#5b6470` | Secondary text                      |
| `--rule`     | `#e8dcc4` | Borders and dividers                |
| `--sea`      | `#1f4e79` | Name, buttons, links, focus ring    |
| `--sky`      | `#3d7ea6` | Section headings                    |
| `--sky-soft` | `#dcebf5` | Tag pills, icon tiles               |
| `--sand`     | `#f5e6cc` | Date pills, alternate tags          |
| `--sand-ink` | `#6b4a12` | Text on sand                        |

Source: the "Coastal vanilla" blue-cream palette from Media.io, adjusted for text contrast.

## Components

- **`.btn`**: outlined pill button. **`.btn-solid`** fills it with sea-blue.
- **`.tag`**: sky pill; **`.tag-sand`** for dates and alternating project tags.
- **`.entries`**: list used for roles and degrees (title, organisation, date pill).
- **`ProjectCard`**: white bordered card; title links to the project page.
- **`GithubIcon`**: the GitHub mark, sized by `.btn svg`.
