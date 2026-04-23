# Frontend Pre-Submit Checklist

## Code Quality
- [ ] No `any` types
- [ ] No unused imports
- [ ] No inline styles (`style={{}}`)
- [ ] `use client` only where truly needed

## Components
- [ ] shadcn/ui used where applicable
- [ ] All interactive states handled (loading, error, empty)
- [ ] Props interface defined with TypeScript

## Performance
- [ ] `next/image` for all images (no raw `<img>`)
- [ ] Heavy components wrapped with `next/dynamic`
- [ ] No unnecessary re-renders (stable references)

## Accessibility
- [ ] Semantic HTML elements used
- [ ] Interactive elements keyboard-navigable
- [ ] Images have alt text

## Final
- [ ] `npx tsc --noEmit` passes
- [ ] No console errors in browser
- [ ] Mobile (375px) layout checked
