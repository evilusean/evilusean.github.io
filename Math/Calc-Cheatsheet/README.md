# Calc Cheatsheet & Quiz

A small, browser-based Calc 1 study app for reviewing derivative rules. It uses plain HTML, CSS, and JavaScript, with MathJax rendering the formulas.

## Contents

The current library contains 23 derivative rules in five groups:

- Basic rules: constant, power, constant multiple, and sum/difference.
- Operations and combinations: product, quotient, and chain rules.
- Exponential and logarithmic derivatives.
- The six trigonometric derivatives.
- The six inverse trigonometric derivatives.

The formula data is defined near the top of `script.js` in `formulaGroups`. Add or edit entries there to extend the library. Each entry has an `id`, `name`, TeX `formula`, `description`, `when`, and `example`.

## Open the app

Open `index.html` in a modern browser, or serve the repository with any static web server and navigate to `Math/Calc-Cheatsheet/`. There is no build step or package installation. The page loads MathJax 3 from jsDelivr, so an internet connection is needed to typeset the formulas.

## How to use it

### Cheatsheet

- Search by rule name, topic, formula text, or description.
- Use the study-set menu to select all formulas or a topic group.
- Use the checkboxes to choose formulas included in flashcards and the screensaver. Select all, clear, or copy a shareable link for the current selection.
- Select a rule’s name to expand or collapse its explanation, use case, and example.
- Select the formula itself to copy its TeX source.
- Turn on **Practice: hide formulas** to conceal formulas. Select a hidden formula to reveal it; save it for later from the expanded card.

### Screensaver

The screensaver cycles through the selected formulas in a shuffled order. Each card now has two timed stages:

1. Show the rule name first, giving you time to recall its derivative.
2. Reveal the formula and (when enabled) its explanation and example.
3. Move to the next rule after the same interval.

Adjust the interval with **Advance speed**, pause or resume the cycle, move manually, or use fullscreen. The default interval is six seconds per stage.

### Flashcards

Flashcards show a rule name without its formula. Click or tap the card, or press Space, to reveal the formula and explanation. Use Previous and Next to move through the selected study set.

### Saved formulas

Use the plus/save button on a formula card or revealed study card to save a rule. Open **Saved** in the header to review or remove entries, download a TXT or CSV copy, or clear the list.

## Keyboard controls

While in Screensaver or Flashcards:

- **Left / Right arrows:** previous or next formula.
- **Space:** pause/resume the screensaver, or reveal a flashcard.
- **F:** toggle fullscreen.
- **Esc:** exit fullscreen or return to the cheatsheet.

## Color cues and saved state

Sine-family notation is shown in warm red and cosine-family notation in blue. Tangent and reciprocal functions have their own accent colors. Formula selections and saved formulas are stored locally in this browser using Calc-specific `localStorage` keys; they do not share state with the Trig Cheatsheet app.

## Notes

- Trigonometric derivative rules assume angles are measured in radians.
- The current content is the derivative-rule set listed above. More Calc 1 topics can be added to the same grouped formula library.
- Inverse trigonometric names are rendered with MathJax `\\operatorname{...}` for consistent support, including `arctan` and `arccsc`.

## TODO / Future Sean Problems :
- Add the basic integration tables, you will need to memorize these for calc
### Basic Integration Tables & Fundamental Formulas
Every integration formula is derived directly by reversing a known differentiation formula. Because antidifferentiation undoes differentiation, each derivative rule corresponds directly to a standard integral rule plus the constant of integration ($+ C$).
#### Constant and Power Rules
- **Constant / Unity Integration Rule:** Integrates a constant rate of change back into a linear function.
  - Derivative Form: $\frac{d}{dx}[x] = 1$
  - Integral Form: $\int 1 \, dx = x + C$
- **Power Rule for Integration:** Reverses the differentiation power rule by increasing the exponent by 1 and dividing by the new exponent (valid for all powers except $r = -1$).
  - Derivative Form: $\frac{d}{dx}[x^r] = r x^{r-1}$
  - Integral Form: $\int x^r \, dx = \frac{x^{r+1}}{r+1} + C \quad (r \neq -1)$
#### Basic Sine & Cosine Rules
- **Integral of Cosine:** Since the derivative of sine is positive cosine, integrating cosine yields positive sine.
  - Derivative Form: $\frac{d}{dx}[\sin x] = \cos x$
  - Integral Form: $\int \cos x \, dx = \sin x + C$
- **Integral of Sine:** Since the derivative of cosine is negative sine, integrating positive sine yields negative cosine.
  - Derivative Form: $\frac{d}{dx}[-\cos x] = \sin x$
  - Integral Form: $\int \sin x \, dx = -\cos x + C$
#### Squared Trigonometric Rules
- **Integral of Secant Squared:** Directly undoes the derivative of tangent.
  - Derivative Form: $\frac{d}{dx}[\tan x] = \sec^2 x$
  - Integral Form: $\int \sec^2 x \, dx = \tan x + C$
- **Integral of Cosecant Squared:** Directly undoes the derivative of negative cotangent.
  - Derivative Form: $\frac{d}{dx}[-\cot x] = \csc^2 x$
  - Integral Form: $\int \csc^2 x \, dx = -\cot x + C$
#### Product Trigonometric Rules
- **Integral of Secant-Tangent Product:** Reverses the derivative of secant.
  - Derivative Form: $\frac{d}{dx}[\sec x] = \sec x \tan x$
  - Integral Form: $\int \sec x \tan x \, dx = \sec x + C$
- **Integral of Cosecant-Cotangent Product:** Reverses the derivative of negative cosecant.
  - Derivative Form: $\frac{d}{dx}[-\csc x] = \csc x \cot x$
  - Integral Form: $\int \csc x \cot x \, dx = -\csc x + C$