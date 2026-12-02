# Web Components Design System

Design tokens (color, radius, spacing) plus five Web Components: `ds-button`, `ds-badge`, `ds-alert`, `ds-modal`, `ds-field`. Shadow DOM encapsulation, CSS custom properties for theming, focus-visible styles, ARIA roles (`alert`, `dialog`, `aria-invalid`).

**Component catalog (live):** https://princ09.github.io/web-components-design-system/

```bash
npm test   # token + WCAG contrast tests
```

## Honest limits
- You asked for Angular or React with Storybook. This is **framework-agnostic Web Components with a hand-built catalog page**, not Storybook, so there are no interactive controls or visual regression tests.
- Only the tokens/contrast logic is unit-tested; components were not tested in automated browser tests. Modal has no focus trap or Escape handling yet.
- White text on the primary blue is about 3.7:1: fine for large/UI text (WCAG 3:1) but not AA for small body text.
