# Design notes

The site reads like a magazine article: a large centred title, a picture, and one column of serif text
between two narrow rails. The page itself is ivory and ink; colour lives in the artwork.

## Logo

A **U** holding a **D** turned on its side, with a point coming to rest above it. It is also a loss curve and
its minimum. The shapes are in `src/lib/logo.ts`; `npm run icons` redraws the favicon, app icons and link
preview from them.

## Type

| Token     | Face           | Used for                                    |
| --------- | -------------- | ------------------------------------------- |
| `--sans`  | Hanken Grotesk | Headings, navigation, captions, tables      |
| `--serif` | Source Serif 4 | Reading text                                |
| `--mono`  | DM Mono        | Contents numbers, line numbers, inline code |

All three are open source (SIL Open Font License) and served from the site itself.

## Palette

| Token       | Hex       | Role                                |
| ----------- | --------- | ----------------------------------- |
| `--bg`      | `#faf9f5` | Page                                |
| `--surface` | `#f3f1ea` | Pills and figure panels             |
| `--fg`      | `#141413` | Ink: text, solid buttons            |
| `--muted`   | `#69675f` | Secondary text                      |
| `--rule`    | `#dcd9ce` | Hairlines                           |
| `--sea`     | `#235c57` | Deep teal: diagram lines, artwork   |
| `--sky`     | `#2a78c4` | Azure: second chart series, artwork |
| `--coral`   | `#d1605a` | Third chart series, artwork         |
| `--moss`    | `#7b8c60` | Artwork ground                      |
| `--clay`    | `#dcb9a2` | Artwork ground                      |

## Layout

- `.page-title` and `.editorial` in `src/styles/layout.css`: contents rail, body column, facts rail. Below
  75rem they stack.
- `SideIndex` numbers the contents. `FactList` holds the facts.
- `Cover` picks a picture from `src/components/covers/`. Each one is computed from the idea behind its
  project.
