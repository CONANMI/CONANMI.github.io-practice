# Design System Strategy: The Kinetic Monolith

## 1. Overview & Creative North Star
**Creative North Star: "The Kinetic Monolith"**
This design system moves away from the "web-as-a-document" philosophy and toward "web-as-an-interface." It is an extreme minimalist framework that draws inspiration from precision engineering and high-end laboratory instrumentation. By utilizing a 0px radius across the board, we reject the soft, "friendly" roundedness of modern SaaS in favor of a sharp, authoritative, and futuristic aesthetic.

To break the "template" look, we use **intentional asymmetry**. Layouts should never be perfectly centered; instead, utilize a 12-column grid where content is weighted heavily to one side, leaving vast "data-voids" (whitespace) that emphasize the importance of the displayed information.

---

## 2. Colors & Surface Architecture
The palette is a cold, high-contrast spectrum designed to feel sterile yet premium.

### The "No-Line" Rule
**Borders are forbidden.** Traditional 1px solid lines create visual clutter that breaks the futuristic immersion. Instead, boundaries are defined through:
*   **Tonal Shifts:** Placing a `surface-container-low` (#edf5fc) element against a `surface` (#f5faff) background.
*   **Hard Edges:** The 0px radius creates a natural geometric "cut" that defines space without needing a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of precision-cut sheets. 
*   **Base:** `surface` (#f5faff) – The primary canvas.
*   **Nesting:** When a component requires a container (like a code snippet or a modular block), use `surface-container-lowest` (#ffffff) to create a "positive" lift, or `surface-container-high` (#e1e9f0) for a "recessed" look.
*   **The "Glass & Gradient" Rule:** For floating navigation or modal overlays, use `surface` at 70% opacity with a `backdrop-filter: blur(20px)`. This creates a "frosted tech" feel that maintains the blue-tinted atmosphere.

### Signature Textures
Main CTAs (Primary Buttons) should not be flat. Use a subtle linear gradient from `primary` (#001e40) to `primary_container` (#003366) at a 135-degree angle. This adds a "weighted" feel to interactive elements, making them feel like physical switches.

---

## 3. Typography: The Technical Editorial
We utilize a dual-typeface system to balance high-tech precision with editorial authority.

*   **Display & Headlines (Space Grotesk):** This is our "Engineered" voice. Its geometric apertures feel futuristic without being unreadable. Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero sections to create a "monumental" feel.
*   **Body & Titles (Inter):** Our "Functional" voice. Inter provides high readability for long-form project descriptions.
*   **The "Data-Label" Treatment:** Use `label-md` in all-caps with increased letter-spacing (0.1em) for metadata (e.g., "DATE // 2024"). This mimics technical blueprints.

---

## 4. Elevation & Depth
In this system, depth is a product of light and layering, not shadows.

*   **The Layering Principle:** Avoid elevation shadows. Instead, use "Tonal Stacking." If a card needs to stand out, change its background to `surface-container-lowest` (#ffffff). The contrast against the light blue `background` provides all the separation required.
*   **Ambient Shadows (The Exception):** If a component *must* float (e.g., a popover), use a "Ghost Shadow": `0px 20px 40px rgba(0, 30, 64, 0.04)`. The blue tint in the shadow (using the `primary` hex) ensures the shadow feels like a natural part of the environment, not a generic grey smudge.
*   **The Ghost Border:** If a form input requires a boundary, use `outline_variant` (#c3c6d1) at **15% opacity**. It should be barely visible—a suggestion of a container rather than a box.

---

## 5. Components

### Buttons
*   **Primary:** Rectangular (0px radius). Background: `primary` gradient. Text: `on_primary` (#ffffff), `label-md` (All-caps).
*   **Secondary:** Ghost style. No background. Border: 1px `primary` at 20% opacity. On hover: background shifts to `primary_fixed` (#d5e3ff) with 0.2s transition.
*   **Micro-Motion:** On hover, the button text should shift 2px to the right, and a small ">" character should appear.

### Modular "Project" Cards
*   **Rule:** No dividers. 
*   **Structure:** Use `surface-container-low` for the card body. Use vertical whitespace (32px+) to separate the title from the metadata.
*   **Interaction:** On hover, the entire card background shifts to `surface-container-highest` (#dbe4ea).

### Inputs & Forms
*   **Style:** Underline only. Use `outline` (#737780) for the bottom border (1px). 
*   **State:** On focus, the border color shifts to `primary` (#001e40) and thickens to 2px.

### Retro TV Loading Component (Signature Item)
For page transitions, implement a horizontal line that expands vertically (the "CRT Power On" effect). Use `primary_container` for the line color. This provides the "retro-future" soul requested.

---

## 6. Do's and Don'ts

### Do:
*   **Do use "PT" as a structural element:** The logo shouldn't just sit in the corner; try using it as a watermark or a large, low-opacity background element (`on_surface` at 2% opacity).
*   **Do embrace the Void:** Use massive margins (e.g., 120px+) between sections. Let the content breathe.
*   **Do use Monospace for numbers:** Use Inter's tabular-nums feature or a monospace variant for dates and percentages to reinforce the tech aesthetic.

### Don't:
*   **Don't use border-radius:** Ever. Even 2px will break the "Monolith" aesthetic.
*   **Don't use pure black:** Use `primary` (#001e40) or `on_background` (#151d22) for deep tones. Pure black feels "cheap" in this cold-blue system.
*   **Don't use human photography:** Use abstract 3D renders, architectural shots, or wireframe illustrations to maintain the futuristic, sterile vibe.