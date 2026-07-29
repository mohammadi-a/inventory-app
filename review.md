# Code Review & Hardening — inventory-app

## Context

A full frontend review (Context patterns, best practices, form validation, UI/UX,
duplication) with recommendations to make the code solid and clean. The app is a
React 19 + Vite + Tailwind v4 client-side inventory manager persisting
products/categories to localStorage via two Context providers.

The review surfaced **1 data-loss bug**, **2 functional bugs**, and a cluster of
best-practice / duplication / a11y issues. **All findings below have been fixed.**

---

## Findings (ranked most-severe first)

### 1. 🔴 CRITICAL — Deleting a product while a filter is active wipes all non-matching products ✅ Fixed
`src/features/products/FilterProducts.jsx` (`ProductsList.onDelete`)

```js
// before
const onDelete = (id) => {
  const updatedProducts = newProduct.filter((item) => item.id !== id);
  setProduct(updatedProducts);      // overwrites the ENTIRE store...
  setNewProduct(updatedProducts);   // ...with only the filtered subset
};
```
`newProduct` was the **filtered/sorted subset**, not the full store. Deleting one item
while a category filter or search was active persisted only the visible subset to
localStorage — every product outside the current filter was permanently lost.

**Fix:** derive the delete from the full `product` list:
```js
const onDelete = (id) => setProduct((prev) => prev.filter((item) => item.id !== id));
```

### 2. 🟠 "Cancel" button submits the form instead of cancelling ✅ Fixed
`src/features/categories/CreateCategoryForm.jsx`

The Cancel `<button>` had no `type`, so inside a `<form>` it defaulted to `type="submit"`,
firing RHF validation on click. **Fix:** added `type="button"`.

### 3. 🟠 Competing derived state — two effects race to own `newProduct` ✅ Fixed
`src/ui/ProductsLayout.jsx`, `src/features/products/CreateProductForm.jsx`,
`src/features/products/FilterProducts.jsx`

`newProduct` was redundant state derived from `product`. Two separate effects wrote it:
`CreateProductForm` set it to the **unfiltered** list on every `product` change, while
`FilterProducts` set it to the **filtered/sorted** list. Adding a product with a filter
active flashed the full list, then re-filtered — a visible race and a classic anti-pattern.

**Fix:** deleted `newProduct` entirely. The visible list is now a single `useMemo` inside
`FilterProducts` derived from `product` + `search` + `sortBy` + `filterSelectedCat`. Removed
the `setNewProduct` prop threading and the `useEffect` in `CreateProductForm`.

### 4. 🟡 Broken label ↔ input association (a11y) across all field components ✅ Fixed
`RHFTextField.jsx`, `RHFTextAreaField.jsx`, `RHFSelect.jsx`, `TextField.jsx`, `Select.jsx`

Labels used `htmlFor={name}` but inputs set only `name`, never `id`. The association was
broken — clicking the label didn't focus the field and screen readers didn't pair them.
**Fix:** added `id={name}` to each control.

### 5. 🟡 Modal closes on any click inside it ✅ Fixed
`src/ui/Modal.jsx`

The backdrop's `onClick={() => onOpen(false)}` bubbled from the inner `.modal` div, so
clicking anywhere inside (text, buttons, selecting) closed the modal. **Fix:** added
`onClick={(e) => e.stopPropagation()}` on the `.modal` container.
*(Future enhancement: Escape-to-close and focus trapping.)*

### 6. 🟡 Quantity persisted as a string ✅ Fixed
`src/features/products/CreateProductForm.jsx`

`type="number"` + RHF `register` yielded a string value ("5"), so quantity was stored as
text. Any future numeric sort/sum would break. **Fix:** registered with
`{ valueAsNumber: true }` plus a `min: 0` validation.

### 7. 🟢 Case-sensitive substring search ✅ Fixed
`src/features/products/FilterProducts.jsx`

`item.title.includes(search)` — "apple" wouldn't match "Apple". **Fix:** compares
`title.toLowerCase().includes(search.trim().toLowerCase())`.

### 8. 🟢 `Math.random()` used as product id ✅ Fixed
`src/features/products/CreateProductForm.jsx`

Collision-prone and non-stable. **Fix:** `crypto.randomUUID()`.

### 9. 🟢 Duplication — RHFTextAreaField was a copy-paste of RHFTextField ✅ Fixed
`src/ui/RHFTextAreaField.jsx` (function was still named `RHFTextField`, passed an invalid
`type` attr to `<textarea>`). **Fix:** renamed the component correctly and dropped the
invalid `type` attribute.
*(Future enhancement: unify the field family into one primitive that switches on an
`as`/`element` prop to remove remaining overlap with `TextField`/`Select`.)*

### 10. 🟢 Minor best-practice cleanups ✅ Fixed
- `src/hooks/useLocalStorageState.js` — effect deps `[value]` → `[key, value]`.
- `src/index.css` — global `user-select: none` (blocked all text selection) scoped to
  `button, label, .btn`.
- `src/features/products/FilterProducts.jsx` — `.sort()` mutated; now `[...arr].sort()`.
- `src/context/DarkModContext.jsx` — removed dead `useState` import.

---

## Known / out-of-scope items

- **Orphaned products:** deleting a category still leaves products referencing a gone
  category (no cascade or "uncategorized" fallback). Not addressed.
- **Lint (`react-refresh/only-export-components`):** the two Context files export both a
  provider component and a hook, which trips this rule. Fixing it properly means splitting
  each context into two files — deferred as a structural change beyond this review's scope.

---

## Files modified

- `src/features/products/FilterProducts.jsx` — delete logic, `useMemo` derived list, search
- `src/ui/ProductsLayout.jsx` — dropped `newProduct` state/threading
- `src/features/products/CreateProductForm.jsx` — dropped sync effect, `valueAsNumber`, UUID
- `src/features/categories/CreateCategoryForm.jsx` — `type="button"` on Cancel
- `src/ui/Modal.jsx` — `stopPropagation`
- `src/ui/RHFTextField.jsx`, `RHFTextAreaField.jsx`, `RHFSelect.jsx`, `TextField.jsx`,
  `Select.jsx` — `id={name}`, rename/dedupe
- `src/hooks/useLocalStorageState.js`, `src/index.css`, `src/context/DarkModContext.jsx` — cleanups

---

## Verification

- `npm run build` — green (377 modules transformed). Lint delta clean (only the two
  pre-existing `react-refresh` errors remain).
- Manual, at http://127.0.0.1:5173/:
  1. Add ≥3 products across ≥2 categories. Filter to one category, delete a product,
     switch back to "All" → **all other products still present** (confirms #1).
  2. Open Add-Category, click **Cancel** → form closes with no validation errors (#2).
  3. Add a product while a category filter is active → list stays filtered, no flash (#3).
  4. Click a field's label → the field focuses (#4).
  5. Click inside the delete modal (not a button) → modal stays open (#5).
  6. Inspect localStorage `product` → `quantity` is a number (#6).
  7. Search "APPLE" matches "apple" (#7).
