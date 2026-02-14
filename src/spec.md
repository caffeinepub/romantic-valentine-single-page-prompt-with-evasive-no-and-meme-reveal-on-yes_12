# Specification

## Summary
**Goal:** Build a romantic, single-purpose Valentine page that asks “Will you be my Valentine?” with an evasive “No” option and a celebratory meme reveal after “Yes”.

**Planned changes:**
- Create a single-page romantic pink/white UI with the prompt text and exactly two options: “Yes” and “No”, sized and spaced for easy tapping on iPad Chrome.
- Implement an evasive “No” button that moves away on hover (desktop) and on attempted press (touch) while staying within the visible viewport.
- Implement a “Yes” success state that transitions without reload and shows the text “Good choice” plus a meme image with appropriate alt text.
- Add and reference the meme image as a static frontend asset at `/assets/generated/good-choice-meme.dim_1200x1200.png` (no backend image serving).

**User-visible outcome:** The user sees a Valentine prompt with “Yes” and a “No” that can’t be clicked; tapping “Yes” switches to a celebratory screen showing “Good choice” and the meme image.
