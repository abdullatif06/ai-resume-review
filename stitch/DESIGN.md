# Design System Document: The Editorial Intelligence Framework

## 1. Overview & Creative North Star
**The Creative North Star: "The Clinical Editor"**
This design system moves away from the generic "SaaS dashboard" aesthetic in favor of a high-end, editorial experience. For a tool like ResumeMatch AI, the UI must feel authoritative, precise, and sophisticated. We achieve this by rejecting "boxed-in" layouts. Instead of traditional grids defined by borders, we use **Intentional Asymmetry** and **Tonal Layering**. The layout should feel like a premium broadsheet newspaper reimagined for the AI age—plenty of white space, razor-sharp typography, and deep teal accents that guide the eye to what matters most.

---

## 2. Colors & Surface Architecture
The color palette is rooted in a professional Deep Teal (`#0F6E56`), balanced by a sophisticated grayscale that prioritizes legibility and optical comfort.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to section off the UI. 
Structural boundaries must be defined solely through background shifts. For example:
- A `surface-container-low` (`#F6F3F2`) sidebar sitting against a `surface` (`#FCF9F8`) main body.
- Using a 64px `spacing-8` gap to define a transition rather than a divider line.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, physical layers. Depth is achieved by "nesting" tokens:
1.  **Base Layer:** `surface` (#FCF9F8) – The canvas.
2.  **Section Layer:** `surface-container-low` (#F6F3F2) – Use for large secondary areas.
3.  **Content Layer:** `surface-container-lowest` (#FFFFFF) – Reserved for the primary "Active" cards or the resume itself.
4.  **Interaction Layer:** `surface-bright` – For hovering states to create a "lifting" effect.

### The "Glass & Gradient" Rule
To elevate the AI experience, use **Glassmorphism** for floating elements (e.g., Score Overlays, Action Tooltips).
- **Token:** `surface-container-lowest` at 80% opacity with a `20px` backdrop-blur.
- **Signature Texture:** Primary CTAs should utilize a subtle linear gradient: `primary` (#005440) to `primary-container` (#0F6E56) at a 135-degree angle. This adds "soul" and depth that prevents the UI from feeling flat or "bootstrap-esque."

---

## 3. Typography: The Editorial Voice
We use **Inter** exclusively, but we manipulate weight and scale to create a hierarchy that feels like a curated document.

*   **Display & Headlines:** Use `headline-lg` (2rem) and `headline-md` (1.75rem) with **Medium (500)** weight. These should have slightly tighter letter-spacing (-0.02em) to feel "tight" and professional.
*   **Metrics & Scores:** To emphasize AI accuracy, use **Semi-Bold (600)** for all numerical data (e.g., "98% Match"). This provides an authoritative "anchor" for the user's eye.
*   **Body & Labels:** Use `body-lg` (1rem) for resume text and `label-md` (0.75rem) for metadata. Keep these at **Regular (400)** to ensure the interface breathes.

---

## 4. Elevation & Depth
Depth is not a shadow; it is a relationship between tones.

*   **The Layering Principle:** Rather than shadows, place a `surface-container-lowest` card on top of a `surface-container-low` background. This creates a "Soft Lift."
*   **Ambient Shadows:** If an element must float (like a modal or dropdown), use an ultra-diffused shadow: `0 12px 32px rgba(28, 27, 27, 0.04)`. The shadow color is a tinted version of `on-surface` (#1C1B1B) to mimic natural light.
*   **The Ghost Border:** If accessibility requires a stroke (e.g., in input fields), use the `outline-variant` token at **20% opacity**. Never use 100% opaque borders.
*   **Asymmetric Breathing Room:** Center the content at `780px` max-width on a `1280px` canvas. Use the extra horizontal space for "floating" AI insights or meta-comments that break the central column, creating a modern, editorial feel.

---

## 5. Components

### Buttons & Actions
*   **Primary Action (Pill):** `24px` radius. Gradient fill (`primary` to `primary-container`). White text.
*   **Secondary Action:** Ghost style. No background, no border. `primary` text color. On hover, apply `surface-container-high`.
*   **Selection Chips:** `8px` radius. Use `primary-fixed` (#A0F3D4) with `on-primary-fixed` text for active states.

### Resume & Match Cards
*   **Constraint:** Forbid the use of divider lines between sections.
*   **Separation:** Use `spacing-4` (1rem) or `spacing-5` (1.25rem) vertical white space combined with subtle background shifts (`surface-container-lowest` vs `surface-container-low`).
*   **The "Match Score" Component:** A large `display-sm` metric in `primary` (#005440) with a circular Glassmorphism backdrop.

### Input Fields
*   **Style:** `8px` radius. Background: `surface-container-low`. 
*   **Focus State:** Shift background to `surface-container-lowest` and add a `1px` Ghost Border in `primary`.

### AI Insight Tooltips
*   **Style:** Glassmorphic card (`surface-container-lowest` @ 80% opacity). 
*   **Animation:** 200ms ease-out "Slide and Fade" from the bottom to simulate intelligence "surfacing."

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use white space as a structural element. If in doubt, add more padding.
*   **Do** use `primary-fixed` tints for highlight states instead of high-contrast yellows or blues.
*   **Do** align all text to a baseline grid to maintain the editorial "cleanliness."

### Don’t:
*   **Don't** use a 1px border to separate the header from the body. Use a subtle `surface-container-low` background for the header instead.
*   **Don't** use standard Material shadows (Level 1-5). Stick to the "Soft Lift" layering or the "Ambient Shadow" defined above.
*   **Don't** use pure black for text. Always use `on-surface` (#1C1B1B) to maintain the high-end, ink-on-paper feel.