# Sample Design Doc

Use this file to test the **Design Doc → PDF** and **Design Doc → DOC** converters.

## Goals

- Demonstrate heading rendering
- Demonstrate paragraph wrapping
- Demonstrate bullet and ordered lists

## Approach

1. Parse the markdown source
2. Tokenize into structured blocks
3. Render each block in the target format

> Pro tip: design docs work best when they're short, opinionated and easy to skim.

## Code example

```js
function add(a, b) {
  return a + b;
}
```

---

That's it — drop this file into the converter to give it a spin.
