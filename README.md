<p align="center">
  <a href="https://decamp-landing.pages.dev/">
    <img src=".github/assets/decamp-hero.png" width="100%" alt="decamp — a candlestick chart reflected in a polished steel visor">
  </a>
</p>

<h1 align="center">Widget starter kit</h1>

<p align="center">Create a decamp widget in one JSON file. Combine quotes, market stats, clocks and notes in the visual editor.</p>

<p align="center">
  <a href="https://decamp-landing.pages.dev/widget-guide.html?template=pulse#editor"><strong>Open the builder</strong></a> &nbsp;·&nbsp;
  <a href="https://decamp-landing.pages.dev/widgets.html">Preview all nine templates</a> &nbsp;·&nbsp;
  <a href="widget.schema.json">JSON schema</a> &nbsp;·&nbsp;
  <a href="https://decamp-landing.pages.dev/download.html">Download decamp</a>
</p>

## Try Market pulse

[Market pulse](widget.json) follows the selected chart. Switch markets or time ranges to see the price, high, low and volume update.

1. Open **Markets → Widgets**. If you already have a widget, select **+**.
2. Paste the following into **GitHub link or widget JSON**.

   ```text
   Decampterminal/widget
   ```

3. Select **Preview**, review the card, then select **Add widget**.

The short link loads [widget.json](widget.json) from the default branch. For another example, paste the URL of its JSON file, such as [the Seoul session](https://github.com/Decampterminal/widget/blob/main/examples/seoul.json). For a file on your computer, select **Open file**.

## Pick a template

| Template | What it shows | Builder |
| --- | --- | --- |
| [Market pulse](widget.json) | The active price, trend, high, low and volume | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=pulse#editor) |
| [Watchlist](examples/watchlist.json) | Separate quotes for JUP, BONK and PYTH | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=watchlist#editor) |
| [World clock](examples/clocks.json) | Seoul, London and New York time | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=clocks#editor) |
| [Daily ranges](examples/ranges.json) | Open, low and high for three markets | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=ranges#editor) |
| [Trading sessions](examples/sessions.json) | The active price with Tokyo and New York clocks | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=sessions#editor) |
| [Session checklist](examples/journal.json) | A UTC clock, notes and market stats | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=journal#editor) |
| [Seoul session](examples/seoul.json) | A quote, stats, a Seoul clock and a note | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=seoul#editor) |
| [Volume monitor](examples/volumes.json) | Volume for three markets | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=volumes#editor) |
| [Shift handoff](examples/handoff.json) | A note between London and Chicago clocks | [Edit](https://decamp-landing.pages.dev/widget-guide.html?template=handoff#editor) |

## Make your own

Open the [builder](https://decamp-landing.pages.dev/widget-guide.html#editor), choose a template and change its `id` and `name`. Edit the blocks, check the preview and choose **Save JSON**. To start from scratch, save this example as `widget.json` and replace `yourname` with your own lowercase prefix.

```json
{
  "format": "afterbell.widget/v1",
  "id": "yourname.market-clock",
  "version": "1.0.0",
  "name": "Market clock",
  "blocks": [
    { "type": "quote", "symbol": "active", "trend": true },
    { "type": "clock", "zone": "Asia/Seoul", "label": "Seoul" }
  ]
}
```

Keep the format string exactly as shown. Use a unique ID of 1–64 lowercase letters, digits, dots, underscores or hyphens, starting with a letter or digit. Keep the name on one line, up to 48 characters. An optional `description` can contain up to 180 characters.

Combine one to six blocks in display order. Save UTF-8 JSON and keep both the file and its formatted export within 16 KiB.

| Block | Settings |
| --- | --- |
| `quote` | Set `symbol`. Add `"trend": true` to draw a sparkline. |
| `stats` | Set `symbol` and choose one to three distinct `fields` from `open`, `high`, `low`, `volume`. |
| `clock` | Use an IANA time zone in `zone` and a one-line `label` of up to 32 characters. |
| `text` | Write up to 400 characters of plain text in `text`. Use `\n` for a line break. |

For `symbol`, use `active` to follow the chart or choose `JUP`, `BONK` or `PYTH` as the starting pair. The [JSON Schema](widget.schema.json) covers the file structure. The optional [AI prompt](prompt.txt) describes the supported blocks. Keep passwords, private keys, API keys and private notes out of prompts and published files.

## Check a file or update

Download or clone this repository. Run the bundled [validator](check-widget.mjs) from the repository folder with Node.js 22 or newer. It works offline without installing packages.

```sh
node check-widget.mjs widget.json
node check-widget.mjs examples/seoul-next.json examples/seoul.json
```

The first command checks the starter. The second compares a proposed update with its previous version. In [Seoul session 1.0.1](examples/seoul-next.json), a New York clock joins the Seoul clock. The validator checks that the ID stays the same and the version increases. An invalid file or update exits with code 1.

## Publish and update

1. Create a [public GitHub repository](https://github.com/new) and put your own `widget.json` at its root. Review the file for private information before publishing.
2. Share `owner/repo` with other decamp users. They can preview the widget in the app before installing it.
3. To publish a revision, replace the file at the same path, keep the ID and increase the version, for example from `1.0.0` to `1.0.1`.
4. Users who installed from GitHub can select **••• → Check update**, review the changes and choose **Update widget**. For a local install, open the newer file with **Open file**.

If the app reports that an ID belongs to another source, choose a new ID for your own copy. See the [sharing guide](https://decamp-landing.pages.dev/widget-guide.html#sharing) for more details.
