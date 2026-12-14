# Punchcard JSON

One file describes one design, printed in as many copies as you ask for. The JSON Schema is in [../schema.json](../schema.json).

| Field | Required | Type | Limit | What it holds |
| --- | --- | --- | --- | --- |
| `business` | yes | text | 40 characters | The name on both sides. |
| `reward` | yes | text | 60 characters | The rule in the customer's words. |
| `tagline` | no | text | 50 characters | A line under the name. |
| `stamps` | no | whole number | 3 to 20 | Circles on the card. Default 8. The last one is the reward circle. |
| `icon` | no | `cup`, `scissors`, `leaf`, `bread`, `bike`, `paw`, `star`, `heart` | | Built-in mark. Default `star`. |
| `iconText` | no | text | 2 characters | A text mark. It replaces `icon`. |
| `specimen` | no | whole number | 0 to `stamps` | Circles punched on card 1, to show a used card. Default 0. |
| `terms` | no | text | 200 characters | Small print on the back. |
| `back` | no | text | 400 characters | Text for the back. Blank line = new paragraph; `- ` lines = list. Empty: the reward shows. |
| `size` | no | `business`, `credit`, `square` | | 89 x 51 mm, 85.6 x 54 mm, 60 x 60 mm. Default `business`. |
| `paper` | no | `a4`, `letter` | | Default `a4`. Portrait. |
| `cards` | no | whole number | 1 to 500 | How many cards. Default: one full sheet. |
| `start` | no | whole number | 0 to 99999 | First serial number. Default 1. |
| `prefix` | no | text | 6 characters | Text before each serial, such as `JR-`. |
| `theme` | no | `roast`, `neon`, `noir`, `riso`, `botanic` | | Default `roast`. |
| `lang` | no | language tag | | Default `en`. `ar`, `he`, `fa` and `ur` set the page right to left. |
| `$schema` | no | URL | | Lets editors check the file. |

Any other field is an error.

## Sheets

- Every card has a 3 mm bleed. Crop marks sit outside the bleed at each corner.
- A4 holds 8 business cards, 8 credit cards or 8 square cards. US Letter holds the same.
- Each sheet prints twice: front page, then back page. Pages = 2 x sheets.
- On the back page every row is mirrored left to right. With a long-edge duplex flip, each back lines up behind its front.
- Serials have at least four digits: `JR-0001`. The same serial shows on the front and the back.

## Example

```json
{
  "business": "Juniper Row Coffee",
  "tagline": "Small-batch roasters · Fernhill Lane",
  "reward": "Buy 7 drinks, the 8th is on us.",
  "stamps": 8,
  "icon": "cup",
  "terms": "One stamp per drink. No cash value.",
  "back": "Hand this card over with every order.",
  "size": "business",
  "paper": "a4",
  "cards": 16,
  "prefix": "JR-",
  "theme": "roast",
  "lang": "en"
}
```
