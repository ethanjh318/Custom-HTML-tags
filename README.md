# Custom HTML tags

A small library of custom HTML elements – drop them in with one `<script>` tag and use them like any other HTML tag. No build step, no dependencies, no CSS to add.

## Using a tag

Copy the folder for the tag you want into your project, then load its script through pasting it in or directly copying the js file.

### The tags

| Tag | What it does | Attributes |
| --- | --- | --- |
| `<mark-react>` | Highlights text with a contrasting colour and round edges, ignoring page CSS. | — |
| `<type-writer>` | Types its text out with a typewriter effect. | `speed`, `cursor` |
| `<copy-box>` | A button that copies its text to the clipboard. | `label` |
| `<release-note>` | A changelog entry with a version badge and date. | `version`, `date` |
| `<count-down>` | Counts down from 30 seconds by default. | `time` |
| `<drop-cap>` | Enlarges the first letter of its text. | — |

Each tag has a `.txt` file next to its script with the full description, attributes and examples.

### Things to know

- Custom element names must contain a hyphen — that's why it's `<count-down>`, not `<countdown>`.
- Styles are injected by each script, so you don't need to add any CSS.
- `<mark-react>`, `<copy-box>` and `<drop-cap>` are works in progress; feedback on those is especially welcome.
- Load the script before the tag appears on the page, or the tag will render as plain text.

#### This open source project is under the MIT License, see LICENSE for the distribution rules.

- Custom element names must contain a hyphen — that's why it's `<count-down>`, not `<countdown>`.
- Styles are injected by each script, so you don't need to add any CSS.
- `<mark-react>`, `<copy-box>` and `<drop-cap>` are works in progress; feedback on those is especially welcome.

## Licence

MIT — see [LICENSE](LICENSE). Use it, change it, ship it.

## Suggestions

* Open an issue describing what you'd like to see.
* People may ask for new tags entirely, which may be accepted.If not, there is already a simple way of doing what the tag does or a custom tag already does what the suggested tag does




The repo is being updated slowly.I apologise for any issues this may cause.
