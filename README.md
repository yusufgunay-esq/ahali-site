# Ahali

**Build the home you have always imagined.** Ahali is a life simulation in development for Windows PC: raise a family across generations, paint every wall, sofa and shirt with one paint system, and watch a hand-painted town keep living whether you watch or not.

Site: https://yusufgunay-esq.github.io/ahali-site/ · Türkçe: https://yusufgunay-esq.github.io/ahali-site/tr/

![Ada, Emre, Zeynep and Kenji in front of the hillside house](assets/img/og.jpg)

The people are rendered headless in Blender from Ahali's own character models and posed with the game's own animation clips (`araclar/blender/site_poz.py` in the game repo). The hillside and the paintable room are SVG drawn in code (`araclar/sahne.mjs`). None of it is gameplay footage.

## Build
Static site, no framework. Both languages come from one template:

```
node araclar/build.mjs
```

Fonts: Zen Maru Gothic and Figtree (SIL OFL 1.1), self-hosted. A game by [Günay Studio](https://yusufgunay-esq.github.io/). All rights reserved.
