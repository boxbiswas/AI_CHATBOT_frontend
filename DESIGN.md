# Dialog: Design System (Aurora Frost)

> Single source of truth for the look and feel of **Dialog**, an AI-powered real-time chatbot.
> Theme: **Aurora Frost**, a professional glassmorphism style in indigo and soft violet, with matching light and dark modes.
>
> **Stack:** React (Vite) · Redux Toolkit (with RTK Query) · React Router · **Tailwind CSS only** · Socket.io client · Lucide icons.
>
> **Styling rule:** all styling is done with Tailwind utility classes. There are no hand-written CSS files, no CSS modules, and no styled-components. The only CSS file contains the three Tailwind directives. Design tokens live in `tailwind.config.js`.

---

## 1. Brand identity

| Item | Value |
| --- | --- |
| App name | **Dialog** |
| Tagline | Conversations, clearly. |
| Personality | Calm, trustworthy, modern, quietly intelligent |
| Visual style | Professional glassmorphism: frosted translucent panels over a soft indigo-violet backdrop |
| Voice (UI copy) | Plain, warm, brief. Sentence case. No exclamation marks on system messages. |

Wordmark: the text "Dialog" in Inter 600 (`font-semibold text-text`), preceded by a 10px circle in `bg-accent`. Never recolor the wordmark.

---

## 2. Core principles

1. **One hue only.** The whole product uses a single accent color (`accent`). There is no secondary, tertiary, or "brand 2" color. Hierarchy comes from fill style, opacity, and weight, never from another hue.
2. **Tokens only.** Components use only the Tailwind classes generated from the tokens in Section 3. No raw hex, no `rgb()`, no arbitrary values like `bg-[#5B6CFF]`.
3. **Everything is glass.** Every surface (cards, sidebar, header, composer, menus, modals) uses one of three glass levels from Section 4. Only the level changes.
4. **One component language.** All buttons share one height scale, radius, font, and state behavior. All inputs, cards, and menus follow the same rules. A new component reuses existing tokens and never invents new ones.
5. **Light and dark are mirrors.** Same layout, same class names, same components. Only token values change between modes.
6. **Readability first.** Glass must never reduce legibility. When in doubt, raise opacity and keep the blur.

---

## 3. Color system

### 3.1 Token table

Every token has one light value and one dark value. Class names are identical in both modes (for example `bg-accent`, `text-text-sub`, `border-glass-border`), so components never need `dark:` color classes.

#### Backdrop

| Token (Tailwind name) | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg-1` | `#E6ECFF` | `#0B1020` | Backdrop gradient start |
| `bg-2` | `#F3EEFF` | `#1A1440` | Backdrop gradient end |
| `blob` | `#9FB0FF` | `#4C5BFF` | Decorative blurred background orb |

#### Glass surfaces

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `glass` | `rgba(255,255,255,0.55)` | `rgba(255,255,255,0.07)` | Default surface (cards, sidebar, header, AI bubble) |
| `glass-strong` | `rgba(255,255,255,0.78)` | `rgba(255,255,255,0.12)` | Floating layers (menus, modals, tooltips, toasts) |
| `glass-inset` | `rgba(255,255,255,0.45)` | `rgba(255,255,255,0.05)` | Fields inside a glass surface (inputs, composer field, search) |
| `glass-border` | `rgba(255,255,255,0.80)` | `rgba(255,255,255,0.14)` | 1px border on every glass surface |
| `scrim` | `rgba(11,16,32,0.35)` | `rgba(0,0,0,0.55)` | Overlay behind modals and drawers |

#### Text

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `text` | `#1B2250` | `#EAF0FF` | Headings, body, message text |
| `text-sub` | `#5A6390` | `#A3AEDB` | Secondary copy, timestamps, helper text |
| `text-muted` | `#7A83AD` | `#7983B0` | Placeholders, disabled labels, metadata only |

Used as `text-text`, `text-text-sub`, `text-text-muted`.

#### Accent (the only brand color)

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `accent` | `#5B6CFF` | `#8B9BFF` | Primary actions, links, active states, user bubble |
| `accent-hover` | `#4A5AF0` | `#A3B0FF` | Hover state of accent fills |
| `accent-active` | `#3F4EDB` | `#B8C2FF` | Pressed state of accent fills |
| `on-accent` | `#FFFFFF` | `#0B1020` | Text and icons placed on an accent fill |
| `accent-soft` | `rgba(91,108,255,0.12)` | `rgba(139,155,255,0.16)` | Selected row, active nav item, subtle badge fill |
| `accent-ring` | `rgba(91,108,255,0.35)` | `rgba(139,155,255,0.45)` | Focus ring halo |

#### Interaction fills

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `hover-fill` | `rgba(27,34,80,0.06)` | `rgba(255,255,255,0.08)` | Hover on any ghost or neutral element |
| `active-fill` | `rgba(27,34,80,0.10)` | `rgba(255,255,255,0.12)` | Pressed state on ghost or neutral element |
| `divider` | `rgba(27,34,80,0.10)` | `rgba(255,255,255,0.10)` | Lines between sections and list rows |

#### Status (feedback only)

Status colors exist **only** to communicate system state. They never decorate, never fill large areas, and never appear on regular buttons.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `success` | `#1E8E5A` | `#5FD39B` | Saved, sent, connected |
| `warning` | `#B7791F` | `#F2C46B` | Rate limit, slow connection |
| `danger` | `#D13B4E` | `#FF8A98` | Errors, failed send, destructive confirm |

Status tints use Tailwind opacity modifiers, for example `bg-danger/12 text-danger`.

### 3.2 Color rules (strict)

- Only the token groups above exist: backdrop, glass, text, accent, interaction fills, status. Do not add more.
- The accent is the **only** hue for interactive emphasis. Never use green, orange, pink, or any other hue for buttons, links, tabs, toggles, charts, or chat categories.
- Hierarchy is created with **style**, not color:
  - Strongest emphasis: solid accent fill (`bg-accent`).
  - Medium emphasis: glass fill with text color (`bg-glass`).
  - Low emphasis: transparent with a hover fill (`bg-transparent hover:bg-hover-fill`).
- Tailwind's default palette is **removed** in the config, so classes like `bg-blue-500` or `text-gray-600` do not exist and fail the build visually.
- Never use pure black or pure white for text on glass. Use `text-text` and `text-text-sub`.
- `text-on-accent` is the only valid text color on a `bg-accent` fill.
- Never use `opacity-*` on text to make it lighter. Use `text-text-sub` or `text-text-muted`.
- Gradients are allowed only in the page backdrop (Section 4.2). No gradient buttons, gradient text, or gradient borders.

### 3.3 Contrast notes

- `text-text` on `bg-glass` over the backdrop passes WCAG AA in both modes.
- `text-on-accent` on `bg-accent`: dark mode is very high contrast. In light mode it is about 4.2:1, which passes for UI components and large or medium-weight text. Button labels must therefore be **14px minimum at `font-medium` or heavier**. If your project requires strict AA for all small text, change the light `accent` to `#4F5FF5` (about 4.9:1) and keep everything else unchanged.
- `text-text-muted` is for placeholders and non-essential metadata only. Never use it for information a user must read.

---

## 4. Glass system

### 4.1 Three glass levels

Defined once as shared class strings (Section 13.3) and reused everywhere.

| Level | Tailwind recipe | Blur | Used for |
| --- | --- | --- | --- |
| Glass 1 (base) | `bg-glass border border-glass-border backdrop-blur-md backdrop-saturate-150 shadow-md rounded-lg` | 16px | Sidebar, header, cards, AI bubbles, settings panels |
| Glass 2 (inset) | `bg-glass-inset border border-glass-border rounded-md` | none | Inputs, search field, composer field, code blocks (sits on Glass 1) |
| Glass 3 (floating) | `bg-glass-strong border border-glass-border backdrop-blur-lg backdrop-saturate-150 shadow-lg rounded-lg` | 24px | Dropdowns, modals, tooltips, toasts, popovers |

Shadows (`shadow-md`, `shadow-lg`) include a 1px inner top highlight, so every glass edge catches light the same way.

| Token | Light | Dark |
| --- | --- | --- |
| `shadow-md` | `0 8px 32px rgba(31,45,120,0.12)` + inner highlight `rgba(255,255,255,0.60)` | `0 8px 32px rgba(0,0,0,0.35)` + inner highlight `rgba(255,255,255,0.08)` |
| `shadow-lg` | `0 16px 48px rgba(31,45,120,0.18)` + same highlight | `0 16px 48px rgba(0,0,0,0.50)` + same highlight |
| `backdrop-blur-sm` / `md` / `lg` | 12px / 16px / 24px | same |

Rules:

- Never stack more than **two** blurred layers (for example, a modal over the main layout). A dropdown inside a modal uses `bg-glass-strong` without extra blur.
- Never put glass on a flat color. Glass always sits over the backdrop in Section 4.2.
- Every glass surface has the 1px `border-glass-border`. No glass surface is borderless.
- **No-blur fallback:** glass classes are written as `bg-glass-strong supports-[backdrop-filter]:bg-glass`, so browsers without `backdrop-filter` get the more opaque surface.
- **Reduced transparency:** a custom `reduce-transparency:` variant (Section 13.1) swaps to `bg-glass-strong` and removes blur for users who ask for it.

### 4.2 Page backdrop

The backdrop is a fixed component rendered once at the app root. It is the only place a gradient is allowed. Two orbs, always in the same positions.

```jsx
// src/components/ui/Backdrop.jsx
export default function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-bg-1 to-bg-2"
    >
      <div className="absolute -right-20 -top-32 h-orb-lg w-orb-lg rounded-full bg-blob opacity-55 blur-orb" />
      <div className="absolute -bottom-32 -left-24 h-orb-md w-orb-md rounded-full bg-accent opacity-20 blur-orb" />
    </div>
  );
}
```

Rules: exactly two orbs, never animated, never duplicated per page.

---

## 5. Typography

| Item | Value |
| --- | --- |
| UI and body font | **Inter** via `@fontsource-variable/inter` (`font-sans`) |
| Code font | **JetBrains Mono** via `@fontsource-variable/jetbrains-mono` (`font-mono`) |
| Weights used | `font-normal` (400), `font-medium` (500), `font-semibold` (600). Nothing heavier. |
| Letter spacing | `tracking-tight` on 20px and above, default elsewhere |
| Case | Sentence case everywhere. No ALL CAPS and no Title Case in UI labels. |

The font size scale is overridden in the config. Only these classes exist:

| Class | Size / line height | Weight | Use |
| --- | --- | --- | --- |
| `text-xs` | 12 / 16 | normal or medium | Timestamps, badges, captions |
| `text-sm` | 13 / 20 | normal or medium | Helper text, sidebar items, table cells, small buttons |
| `text-ui` | 14 / 20 | medium | Default (md) button label |
| `text-base` | 15 / 24 | normal | Chat messages, body copy, inputs, large buttons |
| `text-lg` | 17 / 26 | medium | Card titles, section headers |
| `text-xl` | 20 / 28 | semibold | Page sub-headings |
| `text-2xl` | 24 / 32 | semibold | Page titles |
| `text-3xl` | 30 / 38 | semibold | Auth screen headings only |

Rules:

- Message text is always `text-base`. User and AI messages use the same size.
- Links: `text-accent hover:underline`. Links inside user bubbles: `text-on-accent underline`.
- Markdown inside AI messages: headings max `text-lg`, list items spaced 4px (`space-y-1`), inline code in `bg-glass-inset font-mono text-sm rounded-sm px-1`.

---

## 6. Spacing, sizing, radius

### 6.1 Spacing scale (4px base)

The spacing scale is overridden. Only these steps exist:

| Class suffix | Value | Class suffix | Value |
| --- | --- | --- | --- |
| `1` | 4px | `8` | 32px |
| `2` | 8px | `10` | 40px |
| `3` | 12px | `12` | 48px |
| `4` | 16px | `16` | 64px |
| `5` | 20px | `px` | 1px |
| `6` | 24px | `0` | 0 |

Named sizes added in the config (so no arbitrary values are needed): `w-sidebar` (280px), `h-badge` (22px), `h-dot` / `w-dot` (6px), `h-orb-lg` / `w-orb-lg` (420px), `h-orb-md` / `w-orb-md` (360px), `pb-safe` (`env(safe-area-inset-bottom)`), and max widths `max-w-chat` (768px), `max-w-auth` (400px), `max-w-modal` (480px), `max-w-modal-lg` (640px).

| Context | Spacing |
| --- | --- |
| Inside buttons (horizontal) | `px-4` (md), `px-3` (sm), `px-5` (lg) |
| Card padding | `p-5` (`p-6` on desktop dashboards) |
| Gap between cards | `gap-4` |
| Gap between chat messages | `space-y-3` (same sender), `mt-5` when the sender changes |
| Page horizontal padding | `px-4` mobile, `md:px-6` tablet, `lg:px-8` desktop |

### 6.2 Radius

| Class | Value | Used for |
| --- | --- | --- |
| `rounded-xs` | 4px | Chat bubble tail corner |
| `rounded-sm` | 8px | Small chips, code blocks, tooltips |
| `rounded-md` | 12px | **Buttons, inputs, menu items, toggles** |
| `rounded-lg` | 16px | Cards, panels, chat bubbles, sidebar |
| `rounded-xl` | 24px | Modals, auth card |
| `rounded-full` | 9999px | Pills, avatars, composer, send button, badges |

### 6.3 Control heights

| Size | Class | Font | Icon |
| --- | --- | --- | --- |
| `sm` | `h-8` (32px) | `text-sm` | 16px |
| `md` (default) | `h-10` (40px) | `text-ui` | 18px |
| `lg` | `h-12` (48px) | `text-base` | 20px |

Touch targets on mobile must be at least 44x44px. Add padding or a larger hit area if the visual size is smaller.

---

## 7. Iconography

- Library: **lucide-react** (outline only).
- Stroke width: **1.75** everywhere (`strokeWidth={1.75}`).
- Sizes: 16, 18, 20, 24px only (`size` prop).
- Color: inherits `currentColor`. Default `text-text-sub`; active or selected `text-accent`; on accent fills `text-on-accent`.
- Icons are never multi-colored and never filled.
- Icon-only buttons must have an `aria-label` and a tooltip.

---

## 8. Components

All components use the same tokens, radius rules, and state behavior from Section 9. JSX recipes are in Section 13.3.

### 8.1 Buttons

One `Button` component, one shape, one set of sizes. Variants differ only by fill style, **never by hue**.

| Variant | Classes (core) | Use |
| --- | --- | --- |
| `solid` | `bg-accent text-on-accent` | The single main action per view (Send, Save, Sign in) |
| `glass` | `bg-glass text-text border border-glass-border` | Secondary actions (Cancel, New chat, Export) |
| `ghost` | `bg-transparent text-text-sub` | Tertiary actions, toolbar actions, icon buttons |
| `danger` | `bg-transparent text-danger border border-danger/40` | Destructive actions (Delete chat) |

Shared specs:

- Height from the control scale (default `h-10`), `rounded-md`, `font-medium`, no text transform.
- Padding `px-4` (md). Icon and label gap `gap-2`.
- Maximum **one** `solid` button per view or dialog. Everything else is `glass`, `ghost`, or `danger`.
- In dialogs: confirm on the right, cancel on the left. The destructive confirm uses `danger`, never `solid`.
- Loading: label replaced by a 16px spinner, width unchanged, button not clickable (`aria-busy`).
- Icon-only button: square (`w-8 h-8`, `w-10 h-10`, or `w-12 h-12`), `ghost` by default.

State behavior (every variant):

| State | `solid` | `glass` | `ghost` | `danger` |
| --- | --- | --- | --- | --- |
| Hover | `hover:bg-accent-hover` | `hover:bg-glass-strong` | `hover:bg-hover-fill hover:text-text` | `hover:bg-hover-fill` |
| Pressed | `active:bg-accent-active` | `active:bg-active-fill` | `active:bg-active-fill` | `active:bg-active-fill` |
| Focus visible | global focus style (Section 9.1) | same | same | same |
| Disabled | `disabled:opacity-40 disabled:cursor-not-allowed` | same | same | same |

All variants also use `active:scale-press` (scale 0.98, defined in the config).

### 8.2 Inputs (text, textarea, select, search)

- Classes: `bg-glass-inset border border-glass-border rounded-md h-10 px-3 text-base text-text placeholder:text-text-muted`.
- Leading icon 18px in `text-text-sub`.
- Hover: `hover:border-accent-ring`.
- Focus: `focus:border-accent` plus the global focus style.
- Error: `border-danger`, helper text below in `text-danger text-sm` with an alert icon. Never rely on color alone, always include the message.
- Labels: `text-sm font-medium text-text mb-1`. Helper text: `text-sm text-text-sub`.
- Textarea: same classes, auto-grows, `min-h-10`.

### 8.3 Chat interface

**Layout (desktop):** left sidebar (`w-sidebar`, Glass 1) and a main chat column. Messages are centered with `max-w-chat`. Header (`h-12 px-4`, Glass 1) on top, composer pinned to the bottom.

**Message bubbles**

| Property | User message | AI message |
| --- | --- | --- |
| Alignment | `ml-auto` (right) | left |
| Background | `bg-accent` | Glass 1 (`bg-glass border border-glass-border`) |
| Text | `text-on-accent` | `text-text` |
| Radius | `rounded-lg rounded-br-xs` | `rounded-lg rounded-bl-xs` |
| Width | `w-3/4` of the chat column | `w-5/6` of the chat column |
| Padding | `px-4 py-2` | `px-4 py-3` |
| Font | `text-base` | `text-base` |

- Timestamp: `text-xs text-text-sub`, shown on hover (desktop) or under the last bubble in a group (mobile).
- AI avatar: 28px circle, `bg-accent-soft`, 16px sparkle icon in `text-accent`. User avatar: 28px circle, `bg-glass border border-glass-border`, initials in `text-text`.
- Message actions (copy, regenerate, thumbs up, thumbs down): `ghost` icon buttons, size `sm`, shown on hover under the AI bubble. Active thumb uses `text-accent bg-accent-soft`.
- Typing indicator: AI-style bubble with three 6px dots in `bg-text-sub`, using the `animate-typing` animation with a 160ms stagger.
- Streaming text: a 2px caret in `bg-accent` at the end of the stream (`animate-caret`).
- Error message: AI-style bubble with a `text-danger` icon and message, plus a `glass` "Try again" button.
- New messages enter with `animate-message-in` (fade and rise 8px over 200ms).

**Composer**

- Container: Glass 1, `rounded-full` for single line and `rounded-lg` when multi-line, `p-3`, sits `mb-4` above the bottom edge, with `pb-safe` on mobile.
- Inner field: transparent, no border, `text-text placeholder:text-text-muted`, placeholder "Message Dialog".
- Left: `ghost` icon button (attach, optional). Right: circular `solid` send button (`w-10 h-10 rounded-full`) with an arrow-up icon.
- The send button is the only `solid` button in the chat view. When the field is empty it stays visible at `opacity-40`.
- Below the composer: `text-xs text-text-muted` note, for example "Dialog can make mistakes. Check important info."

**Sidebar**

- Glass 1, `w-sidebar`. Below 1024px it becomes a left drawer (Glass 3).
- Top: wordmark and a `glass` "New chat" button (full width, `md`).
- Conversation rows: `h-10 rounded-md px-3 text-sm text-text-sub hover:bg-hover-fill`. Selected: `bg-accent-soft text-text` with a 2px `bg-accent` bar on the left edge.
- Group labels (Today, Yesterday, Previous 7 days): `text-xs font-medium text-text-muted`.
- Bottom: user card with avatar, name, and a `ghost` settings icon button.

**Chat categories** (casual, professional, creative, sports, finance, and so on)

- Chip row or segmented control. Every chip uses the same style: unselected `bg-glass text-text-sub border border-glass-border`; selected `bg-accent-soft text-accent border border-accent/40`.
- Categories are distinguished by **icon and label only**, never by color.

### 8.4 Cards and panels

- Glass 1, `p-5`.
- Title `text-lg font-medium text-text`, description `text-sm text-text-sub`.
- Interactive cards: `hover:bg-glass-strong hover:-translate-y-px transition`. No other hover effects.
- Dividers inside a card: `border-t border-divider`.

### 8.5 Menus, dropdowns, popovers

- Glass 3, `p-1`, `w-full max-w-modal` (never wider than the modal width), 8px (`mt-2`) gap from the trigger.
- Items: `h-10 rounded-md px-3 text-sm text-text hover:bg-hover-fill`. Selected shows a check icon in `text-accent`.
- Destructive item: `text-danger`. Separators: `border-t border-divider`.

### 8.6 Modals and dialogs

- Glass 3, `rounded-xl`, `p-6`, `max-w-modal` (`max-w-modal-lg` for settings).
- Scrim: `fixed inset-0 bg-scrim backdrop-blur-sm` (the `backdrop-blur-sm` is 12px; use sparingly).
- Title `text-xl font-semibold`, body `text-base text-text-sub`. Footer: right-aligned buttons with `gap-3`.
- Close icon button (ghost, `sm`) in the top-right. Esc closes. Focus is trapped.

### 8.7 Toggles, checkboxes, radios, sliders

- Toggle: 40x24px, `rounded-full`. Off: `bg-glass-inset border border-glass-border`. On: `bg-accent`. Thumb: 18px circle, `bg-on-accent` when on, `bg-text-sub` when off.
- Checkbox: 18px, `rounded-xs`. Unchecked: `bg-glass-inset border border-glass-border`. Checked: `bg-accent` with a `text-on-accent` check icon.
- Radio: 18px circle, same as checkbox with an inner 8px dot in `bg-on-accent`.
- Slider: 4px track `bg-divider`, filled part `bg-accent`, 16px thumb `bg-accent`.

### 8.8 Badges and chips

- `h-badge px-2 rounded-full text-xs font-medium`.
- Neutral: `bg-glass-inset text-text-sub`.
- Accent: `bg-accent-soft text-accent`.
- Status: `bg-danger/12 text-danger` (and the same pattern for `success` and `warning`).

### 8.9 Tooltips and toasts

- Tooltip: Glass 3, `rounded-sm px-3 py-1 text-xs text-text`, delay 300ms.
- Toast: Glass 3, `rounded-lg px-4 py-3`, `gap-2` between icon and text. Bottom-center on mobile, bottom-right on desktop. Auto-dismiss after 4s (errors 6s). The status icon uses the status color; text stays `text-text`.
- Toast state lives in Redux (`ui.toasts`) so any slice or thunk can raise one.

### 8.10 Tabs and navigation

- Tabs: row with `border-b border-divider`. Tab `h-10 text-sm font-medium`. Inactive `text-text-sub hover:text-text`. Active `text-text border-b-2 border-accent`.
- Segmented control: Glass 2 container with `p-1 rounded-md`. Selected segment `bg-glass-strong text-text`. No accent fill.

### 8.11 Tables and lists (admin panel)

- Table inside a Glass 1 card. Header row `text-xs font-medium text-text-sub`, no fill. Rows `h-12 border-b border-divider hover:bg-hover-fill`.
- Numbers right-aligned with `tabular-nums`.

### 8.12 Charts and analytics

- Use one hue: `accent`, with tints through opacity (100%, 70%, 45%, 25%) when a series needs differentiation. Gridlines `divider`. Axis labels `text-xs text-text-sub`.
- Differentiate more series with line style (solid, dashed) and markers, not new colors.
- Chart tooltips use Glass 3.
- Stat cards: Glass 1, value `text-2xl font-semibold text-text`, label `text-sm text-text-sub`. Deltas are `text-text-sub` with an arrow icon. Use `success` or `danger` only for real good or bad status such as error rate.
- Chart library must read colors from CSS variables (for example `rgb(var(--accent-rgb))`), so charts follow the theme.

### 8.13 Feedback and rating

- Thumbs up and down are `ghost` icon buttons. Selected: `text-accent bg-accent-soft`.
- Optional feedback box follows the Input spec and appears inline under the message in a Glass 2 container.
- Ratings are saved through an RTK Query mutation and shown optimistically.

### 8.14 Empty states, loading, skeletons

- Empty state: centered, 48px icon in `text-accent` inside a 72px `bg-accent-soft rounded-full` circle (use `w-16 h-16`), `text-lg` title, `text-sm text-text-sub` description, one `solid` or `glass` button.
- Skeleton: `bg-glass-inset animate-pulse` blocks with the radius of the real element.
- Spinner: 16 or 20px, 2px stroke in `currentColor`, `animate-spin`.
- Page-level loading: skeleton of the layout, never a blank screen. Driven by RTK Query `isLoading`.

### 8.15 Authentication screens

- Centered Glass 1 card, `rounded-xl p-8 w-full max-w-auth`, over the standard backdrop.
- Wordmark on top, `text-3xl` heading, `text-sm text-text-sub` subtitle.
- Fields stacked with `space-y-4`. One `solid` full-width button (`lg`). Alternative actions (Google sign-in, sign-up link) use `glass` and links.
- Routes: `/login`, `/signup` (public), everything else behind a `ProtectedRoute` that reads `auth` from Redux.

### 8.16 Scrollbars

- Thin, themed scrollbars are applied globally by the Tailwind plugin base layer (Section 13.1): 8px wide, transparent track, `divider`-colored thumb. No native bright scrollbars in dark mode.

---

## 9. States and interaction

### 9.1 Focus

Every interactive element has the same visible focus style, applied once in the plugin base layer so no component can forget it:

- 2px outline in `accent`, 2px offset, plus a 4px `accent-ring` halo.
- Never remove outlines (`outline-none`) without this replacement.

### 9.2 Hover, pressed, selected, disabled

| State | Rule |
| --- | --- |
| Hover | Neutral elements `hover:bg-hover-fill`. Accent fills `hover:bg-accent-hover`. Glass elements step up to `hover:bg-glass-strong`. |
| Pressed | Neutral elements `active:bg-active-fill`. Accent fills `active:bg-accent-active`. Scale 0.98 (`active:scale-press`). |
| Selected | `bg-accent-soft` with `text-accent` or `text-text`. A selected state never uses a solid accent fill, except toggles, checkboxes, and radios. |
| Disabled | `opacity-40 cursor-not-allowed`, no hover or pressed effects. Explain the reason in a tooltip where possible. |

---

## 10. Motion

Duration and easing are defined in the config:

| Class | Value | Use |
| --- | --- | --- |
| `duration-fast` | 120ms | Hover, color changes |
| `duration-base` | 200ms | Menus, tooltips, toggles |
| `duration-slow` | 320ms | Modals, drawers, page transitions |
| `ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Entering elements |
| `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Moving and resizing |

Named animations: `animate-message-in`, `animate-typing`, `animate-caret`, plus the built-in `animate-spin` and `animate-pulse`.

Rules:

- Animate only `opacity`, `transform`, color properties, and `box-shadow`. Never animate blur values.
- Modals fade and scale from 0.97 to 1 over 200ms. Drawers slide over 320ms.
- Every animated element also has `motion-reduce:animate-none motion-reduce:transition-none`, so users with reduced motion get no movement.

---

## 11. Layout and responsiveness

| Breakpoint | Tailwind | Layout |
| --- | --- | --- |
| Mobile | default | Single column. Sidebar becomes a left drawer (Glass 3). Composer full width with `mx-3`. |
| Tablet | `md:` (768px) | Single column with drawer sidebar. Message column max 640px. |
| Desktop | `lg:` (1024px) | Persistent `w-sidebar` and centered `max-w-chat` column. |
| Wide | `2xl:` (1536px) | Same as desktop. Extra space stays as backdrop. Never stretch the chat column. |

- Use `h-dvh` for full-height layouts on mobile and `pb-safe` for the composer.
- Admin dashboard: `grid grid-cols-12 gap-4`, cards span `col-span-12 md:col-span-6 lg:col-span-3` (or 4, 6, 12).
- The sidebar open state lives in Redux (`ui.sidebarOpen`).

---

## 12. Accessibility

- Text contrast: 4.5:1 minimum for body text, 3:1 for large text and UI components. See Section 3.3 for the accent notes.
- Keyboard: every action reachable by keyboard, logical tab order, Esc closes overlays, Enter sends and Shift+Enter inserts a newline in the composer.
- Screen readers: new AI messages are announced through an `aria-live="polite"` region. Icon-only controls have `aria-label`. Status is never conveyed by color alone.
- Respect `prefers-color-scheme` on first load (theme `system`), then persist the user's choice. Respect `prefers-reduced-motion` (`motion-reduce:`) and `prefers-reduced-transparency` (`reduce-transparency:`).

---

## 13. Implementation (React, Redux Toolkit, Tailwind only)

### 13.1 Tailwind config: tokens, scales, and plugin (`tailwind.config.js`)

This one file replaces all custom CSS. Solid colors are stored as space-separated RGB channels so opacity modifiers work (`bg-accent/40`, `border-danger/40`). Colors that already include alpha (glass, fills, scrim) are stored as full `rgba()` values and are used without modifiers.

```js
import plugin from "tailwindcss/plugin";

const solid = (name) => `rgb(var(--${name}-rgb) / <alpha-value>)`;
const baked = (name) => `var(--${name})`;

const light = {
  "--bg-1-rgb": "230 236 255",
  "--bg-2-rgb": "243 238 255",
  "--blob-rgb": "159 176 255",
  "--text-rgb": "27 34 80",
  "--text-sub-rgb": "90 99 144",
  "--text-muted-rgb": "122 131 173",
  "--accent-rgb": "91 108 255",
  "--accent-hover-rgb": "74 90 240",
  "--accent-active-rgb": "63 78 219",
  "--on-accent-rgb": "255 255 255",
  "--success-rgb": "30 142 90",
  "--warning-rgb": "183 121 31",
  "--danger-rgb": "209 59 78",
  "--glass": "rgba(255,255,255,0.55)",
  "--glass-strong": "rgba(255,255,255,0.78)",
  "--glass-inset": "rgba(255,255,255,0.45)",
  "--glass-border": "rgba(255,255,255,0.80)",
  "--glass-highlight": "rgba(255,255,255,0.60)",
  "--scrim": "rgba(11,16,32,0.35)",
  "--accent-soft": "rgba(91,108,255,0.12)",
  "--accent-ring": "rgba(91,108,255,0.35)",
  "--hover-fill": "rgba(27,34,80,0.06)",
  "--active-fill": "rgba(27,34,80,0.10)",
  "--divider": "rgba(27,34,80,0.10)",
  "--shadow-md-color": "rgba(31,45,120,0.12)",
  "--shadow-lg-color": "rgba(31,45,120,0.18)",
};

const dark = {
  "--bg-1-rgb": "11 16 32",
  "--bg-2-rgb": "26 20 64",
  "--blob-rgb": "76 91 255",
  "--text-rgb": "234 240 255",
  "--text-sub-rgb": "163 174 219",
  "--text-muted-rgb": "121 131 176",
  "--accent-rgb": "139 155 255",
  "--accent-hover-rgb": "163 176 255",
  "--accent-active-rgb": "184 194 255",
  "--on-accent-rgb": "11 16 32",
  "--success-rgb": "95 211 155",
  "--warning-rgb": "242 196 107",
  "--danger-rgb": "255 138 152",
  "--glass": "rgba(255,255,255,0.07)",
  "--glass-strong": "rgba(255,255,255,0.12)",
  "--glass-inset": "rgba(255,255,255,0.05)",
  "--glass-border": "rgba(255,255,255,0.14)",
  "--glass-highlight": "rgba(255,255,255,0.08)",
  "--scrim": "rgba(0,0,0,0.55)",
  "--accent-soft": "rgba(139,155,255,0.16)",
  "--accent-ring": "rgba(139,155,255,0.45)",
  "--hover-fill": "rgba(255,255,255,0.08)",
  "--active-fill": "rgba(255,255,255,0.12)",
  "--divider": "rgba(255,255,255,0.10)",
  "--shadow-md-color": "rgba(0,0,0,0.35)",
  "--shadow-lg-color": "rgba(0,0,0,0.50)",
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    // The default palette and scales are REPLACED, not extended.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      "bg-1": solid("bg-1"),
      "bg-2": solid("bg-2"),
      blob: solid("blob"),
      text: solid("text"),
      "text-sub": solid("text-sub"),
      "text-muted": solid("text-muted"),
      accent: solid("accent"),
      "accent-hover": solid("accent-hover"),
      "accent-active": solid("accent-active"),
      "on-accent": solid("on-accent"),
      success: solid("success"),
      warning: solid("warning"),
      danger: solid("danger"),
      glass: baked("glass"),
      "glass-strong": baked("glass-strong"),
      "glass-inset": baked("glass-inset"),
      "glass-border": baked("glass-border"),
      scrim: baked("scrim"),
      "accent-soft": baked("accent-soft"),
      "accent-ring": baked("accent-ring"),
      "hover-fill": baked("hover-fill"),
      "active-fill": baked("active-fill"),
      divider: baked("divider"),
    },
    spacing: {
      0: "0", px: "1px", 1: "4px", 2: "8px", 3: "12px", 4: "16px", 5: "20px",
      6: "24px", 8: "32px", 10: "40px", 12: "48px", 16: "64px",
    },
    borderRadius: {
      none: "0", xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px", full: "9999px",
    },
    boxShadow: {
      none: "none",
      md: "0 8px 32px var(--shadow-md-color), inset 0 1px 0 var(--glass-highlight)",
      lg: "0 16px 48px var(--shadow-lg-color), inset 0 1px 0 var(--glass-highlight)",
    },
    backdropBlur: { none: "0", sm: "12px", md: "16px", lg: "24px" },
    blur: { none: "0", orb: "80px" },
    fontFamily: {
      sans: ['"Inter Variable"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      mono: ['"JetBrains Mono Variable"', "ui-monospace", "SF Mono", "Menlo", "monospace"],
    },
    fontSize: {
      xs: ["12px", "16px"],
      sm: ["13px", "20px"],
      ui: ["14px", "20px"],
      base: ["15px", "24px"],
      lg: ["17px", "26px"],
      xl: ["20px", "28px"],
      "2xl": ["24px", "32px"],
      "3xl": ["30px", "38px"],
    },
    fontWeight: { normal: "400", medium: "500", semibold: "600" },
    extend: {
      spacing: {
        sidebar: "280px",
        badge: "22px",
        dot: "6px",
        "orb-lg": "420px",
        "orb-md": "360px",
        safe: "env(safe-area-inset-bottom)",
      },
      maxWidth: {
        chat: "768px", auth: "400px", modal: "480px", "modal-lg": "640px",
      },
      opacity: { 12: "0.12", 55: "0.55" },
      scale: { press: "0.98" },
      transitionDuration: { fast: "120ms", base: "200ms", slow: "320ms" },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "message-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        typing: { "0%, 80%, 100%": { opacity: "0.3" }, "40%": { opacity: "1" } },
        caret: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: {
        "message-in": "message-in 200ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        typing: "typing 1.2s ease-in-out infinite",
        caret: "caret 1s steps(1) infinite",
      },
    },
  },
  plugins: [
    plugin(({ addBase, addVariant }) => {
      addBase({
        ":root": { ...light, colorScheme: "light" },
        ".dark": { ...dark, colorScheme: "dark" },
        body: {
          fontFamily: '"Inter Variable", system-ui, sans-serif',
          fontSize: "15px",
          lineHeight: "24px",
          color: "rgb(var(--text-rgb))",
          backgroundColor: "rgb(var(--bg-1-rgb))",
          WebkitFontSmoothing: "antialiased",
        },
        ":focus-visible": {
          outline: "2px solid rgb(var(--accent-rgb))",
          outlineOffset: "2px",
          boxShadow: "0 0 0 4px var(--accent-ring)",
        },
        "*": { scrollbarWidth: "thin", scrollbarColor: "var(--divider) transparent" },
        "::selection": { backgroundColor: "var(--accent-ring)" },
      });
      addVariant("reduce-transparency", "@media (prefers-reduced-transparency: reduce)");
    }),
  ],
};
```

The only CSS file in the project:

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Required packages: `tailwindcss`, `postcss`, `autoprefixer`, `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`.

Notes:

- Tailwind v3 syntax is shown. On Tailwind v4, declare the same values in `@theme` inside `index.css` and move the plugin base styles into `@layer base`.
- Because the spacing, color, radius, and font scales are replaced, any class outside the design system simply does not exist.
- Arbitrary values (`w-[317px]`, `bg-[#fff]`) are not allowed in components. If a new size is genuinely needed, add a named token to `extend` first.

### 13.2 Redux Toolkit architecture

Redux owns every piece of UI-relevant state, so the design system's states map directly to store data.

```
src/
├── main.jsx                      (fonts, Provider, RouterProvider)
├── index.css                     (three Tailwind directives only)
├── app/
│   ├── store.js                  (configureStore, middleware)
│   ├── api.js                    (RTK Query: auth, history, feedback, settings, admin)
│   ├── socketMiddleware.js       (Socket.io connection, dispatches chat actions)
│   └── hooks.js                  (useAppDispatch, useAppSelector)
├── features/
│   ├── auth/authSlice.js         (user, status, token handling)
│   ├── conversations/conversationsSlice.js  (list, activeId, category)
│   ├── chat/chatSlice.js         (messagesById, typing, streaming, error)
│   ├── settings/settingsSlice.js (botName, category, theme: light | dark | system)
│   └── ui/uiSlice.js             (sidebarOpen, modal, toasts)
├── components/
│   ├── ui/                       (Backdrop, Button, Input, Card, Modal, Menu, Toggle, Badge, Toast, Tooltip, glass.js, cn.js)
│   ├── chat/                     (MessageBubble, Composer, TypingIndicator, MessageActions, CategoryChips)
│   ├── sidebar/                  (Sidebar, ConversationList, UserCard)
│   └── admin/                    (StatCard, DataTable, ChartCard)
├── pages/                        (LoginPage, SignupPage, ChatPage, SettingsPage, AdminPage)
└── routes.jsx                    (React Router, ProtectedRoute)
```

State to UI mapping:

| Redux state | UI result |
| --- | --- |
| `chat.typing[conversationId] === true` | Show `TypingIndicator` bubble |
| `chat.streaming[messageId]` | Render partial text with the accent caret |
| `chat.error` | Error bubble with a `glass` "Try again" button |
| `conversations.activeId` | Selected sidebar row (`bg-accent-soft` and left bar) |
| `settings.category` | Selected category chip |
| `settings.theme` | `dark` class on `<html>` (see below) |
| `ui.sidebarOpen` | Drawer visibility on mobile |
| `ui.toasts` | Toast stack |
| RTK Query `isLoading` | Skeletons |
| RTK Query `isError` | Inline error with `text-danger` and a retry button |

Socket.io lives in middleware, never inside components. Components dispatch `chat/sendMessage`, and the middleware emits to the server and dispatches `chat/messageReceived`, `chat/typingChanged`, and `chat/streamChunk`.

**Theme handling (Redux, no extra library):**

```js
// features/settings/settingsSlice.js (theme part)
// theme: "light" | "dark" | "system"

// app/themeListener.js
export function applyTheme(theme) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
}
```

- A listener middleware watches `settings/setTheme`, calls `applyTheme`, saves the value to `localStorage`, and (for logged-in users) saves it to MongoDB through an RTK Query mutation.
- A small inline script in `index.html` reads `localStorage` and adds the `dark` class before React mounts, so there is no flash of the wrong theme.
- When the theme is `system`, a `matchMedia` change listener re-applies it.
- The theme toggle (sun and moon `ghost` icon button, options Light, Dark, System) lives in Settings and in the sidebar footer.

### 13.3 Component recipes (JSX with Tailwind only)

Helpers:

```js
// components/ui/cn.js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...inputs) => twMerge(clsx(inputs));
```

> `tailwind-merge` must be configured with the custom scale names (`text-ui`, `rounded-xs`, color tokens) via `extendTailwindMerge`, so it resolves conflicts correctly.

Glass levels:

```js
// components/ui/glass.js
const base = "border border-glass-border";
export const glass1 = `${base} bg-glass-strong supports-[backdrop-filter]:bg-glass backdrop-blur-md backdrop-saturate-150 shadow-md rounded-lg reduce-transparency:bg-glass-strong reduce-transparency:backdrop-blur-none`;
export const glass2 = `${base} bg-glass-inset rounded-md`;
export const glass3 = `${base} bg-glass-strong backdrop-blur-lg backdrop-saturate-150 shadow-lg rounded-lg reduce-transparency:backdrop-blur-none`;
```

Button:

```jsx
// components/ui/Button.jsx
import { cva } from "class-variance-authority";
import { cn } from "./cn";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-fast ease-out active:scale-press disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        solid: "bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-active",
        glass: "bg-glass text-text border border-glass-border hover:bg-glass-strong active:bg-active-fill",
        ghost: "bg-transparent text-text-sub hover:bg-hover-fill hover:text-text active:bg-active-fill",
        danger: "bg-transparent text-danger border border-danger/40 hover:bg-hover-fill active:bg-active-fill",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-ui",
        lg: "h-12 px-5 text-base",
      },
      icon: { true: "px-0", false: "" },
    },
    compoundVariants: [
      { icon: true, size: "sm", class: "w-8" },
      { icon: true, size: "md", class: "w-10" },
      { icon: true, size: "lg", class: "w-12" },
    ],
    defaultVariants: { variant: "glass", size: "md", icon: false },
  }
);

export default function Button({ variant, size, icon, className, loading, children, ...props }) {
  return (
    <button
      className={cn(button({ variant, size, icon }), className)}
      aria-busy={loading || undefined}
      disabled={loading || props.disabled}
      {...props}
    >
      {children}
    </button>
  );
}
```

Input:

```jsx
export const inputClass =
  "h-10 w-full rounded-md border border-glass-border bg-glass-inset px-3 text-base text-text placeholder:text-text-muted hover:border-accent-ring focus:border-accent";
export const inputErrorClass = "border-danger hover:border-danger focus:border-danger";
```

Message bubble:

```jsx
// components/chat/MessageBubble.jsx
import { cn } from "../ui/cn";
import { glass1 } from "../ui/glass";

export default function MessageBubble({ role, children }) {
  const isUser = role === "user";
  return (
    <div className={cn("flex animate-message-in motion-reduce:animate-none", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "rounded-lg text-base",
          isUser
            ? "w-3/4 rounded-br-xs bg-accent px-4 py-2 text-on-accent"
            : cn(glass1, "w-5/6 rounded-bl-xs px-4 py-3 text-text")
        )}
      >
        {children}
      </div>
    </div>
  );
}
```

Typing indicator:

```jsx
export default function TypingIndicator() {
  return (
    <div className="inline-flex gap-1 rounded-lg rounded-bl-xs border border-glass-border bg-glass px-4 py-3" role="status" aria-label="Dialog is typing">
      {[0, 160, 320].map((d) => (
        <span key={d} style={{ animationDelay: `${d}ms` }}
              className="h-dot w-dot animate-typing rounded-full bg-text-sub motion-reduce:animate-none" />
      ))}
    </div>
  );
}
```


Composer:

```jsx
<form className={cn(glass1, "mx-3 mb-4 flex items-end gap-2 rounded-full p-3 pb-safe")}>
  <Button variant="ghost" icon aria-label="Attach file"><Paperclip size={18} strokeWidth={1.75} /></Button>
  <textarea
    rows={1}
    placeholder="Message Dialog"
    className="min-h-10 flex-1 resize-none bg-transparent py-2 text-base text-text placeholder:text-text-muted"
  />
  <Button variant="solid" icon className="rounded-full" aria-label="Send message">
    <ArrowUp size={18} strokeWidth={1.75} />
  </Button>
</form>
```

Sidebar item:

```jsx
<button
  className={cn(
    "relative flex h-10 w-full items-center rounded-md px-3 text-sm text-text-sub hover:bg-hover-fill",
    active && "bg-accent-soft text-text before:absolute before:inset-y-2 before:left-0 before:w-px before:bg-accent"
  )}
>
```

Category chip:

```jsx
const chip = (selected) =>
  cn(
    "inline-flex h-8 items-center gap-2 rounded-full border px-3 text-sm font-medium",
    selected
      ? "border-accent/40 bg-accent-soft text-accent"
      : "border-glass-border bg-glass text-text-sub hover:bg-glass-strong"
  );
```

Badge, toggle, modal:

```jsx
export const badgeClass = (tone = "neutral") =>
  cn(
    "inline-flex h-badge items-center rounded-full px-2 text-xs font-medium",
    tone === "neutral" && "bg-glass-inset text-text-sub",
    tone === "accent" && "bg-accent-soft text-accent",
    tone === "success" && "bg-success/12 text-success",
    tone === "warning" && "bg-warning/12 text-warning",
    tone === "danger" && "bg-danger/12 text-danger"
  );

export const toggleTrack = (on) =>
  cn("relative h-6 w-10 rounded-full border border-glass-border transition-colors duration-base", on ? "bg-accent" : "bg-glass-inset");

// Modal
<div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4 backdrop-blur-sm">
  <div role="dialog" aria-modal="true" className={cn(glass3, "w-full max-w-modal rounded-xl p-6")}>...</div>
</div>
```

Root layout:

```jsx
// App shell
<>
  <Backdrop />
  <div className="flex h-dvh text-text">
    <Sidebar />   {/* glass1, w-sidebar on lg, drawer below */}
    <main className="flex min-w-0 flex-1 flex-col">
      <Header />  {/* glass1 */}
      <Messages /> {/* mx-auto w-full max-w-chat flex-1 overflow-y-auto px-4 */}
      <Composer />
    </main>
  </div>
  <Toasts />
</>
```

---

## 14. Consistency checklist (review before merging any UI)

- [ ] No CSS files other than `index.css` with the three Tailwind directives. No CSS modules, no inline `style` for visuals (the typing-dot animation delay is the only allowed inline style).
- [ ] No arbitrary Tailwind values (`[...]`) and no raw hex, rgb, or rgba values in components.
- [ ] No default Tailwind colors (for example `bg-blue-500`, `text-gray-600`). They do not exist in the config.
- [ ] Only one hue (accent) used for emphasis. No second brand color anywhere.
- [ ] Status colors used only for status messages, icons, and badges.
- [ ] Maximum one `solid` button per view.
- [ ] Every surface uses `glass1`, `glass2`, or `glass3` and has the 1px glass border.
- [ ] Buttons, inputs, and menu items use `rounded-md`. Cards use `rounded-lg`. Modals use `rounded-xl`.
- [ ] Control heights are `h-8`, `h-10`, or `h-12` only.
- [ ] Text uses `text-text`, `text-text-sub`, or `text-text-muted`. No opacity on text.
- [ ] No `dark:` color overrides in components. Dark mode comes from tokens only.
- [ ] Focus ring is visible and identical on every interactive element.
- [ ] Looks correct and readable in both light and dark mode.
- [ ] Every animation has a `motion-reduce:` fallback.
- [ ] Sentence case in all labels and headings.
- [ ] Server and socket data flows through Redux (RTK Query and middleware), never through ad-hoc component state, so loading, error, and typing states always render the same way.

---

## 15. Do and don't

| Do | Don't |
| --- | --- |
| Use `bg-accent` for the single most important action | Add a second color for "secondary" buttons |
| Show hierarchy through fill style (solid, glass, ghost) | Show hierarchy through different hues |
| Use `bg-accent-soft` for selected and active states | Fill selected rows with a solid accent color |
| Use the shared `glass1`, `glass2`, `glass3` class strings | Rebuild glass with one-off classes |
| Differentiate chat categories with icons and labels | Give each category its own color |
| Differentiate chart series with opacity, dashes, and markers | Use rainbow chart palettes |
| Use status colors for errors and confirmations only | Use red, green, or amber for decoration |
| Add a named token to `tailwind.config.js` when a new size is needed | Use arbitrary values like `w-[317px]` |
| Keep messages at `text-base` for both senders | Shrink AI messages or style them differently in size |
| Keep state in Redux and render from it | Let components own socket or fetch state |