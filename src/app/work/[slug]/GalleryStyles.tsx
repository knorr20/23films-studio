// Include the rules with the server-rendered gallery on both direct visits and
// client navigations. A missing route stylesheet must never expose full-size stills.
export function GalleryStyles() {
  return <style data-film-gallery="">{galleryCss}</style>;
}

const galleryCss = `
.film-gallery__page {
  --ink: #0a0a0a;
  --white: #f6f6f4;
  --muted: #a4a4a4;
  --rule: #2a2a2a;
  --pad: max(4.4vw, env(safe-area-inset-left), env(safe-area-inset-right));
  --head: var(--header-offset);
  --nav: 106px;
  --small: 0.8125rem;
  margin-inline: auto;
  width: min(calc(100% - 2 * var(--pad)), 1440px);
  padding-top: var(--head);
  color: var(--white);
  font:
    400 1rem/1.5 var(--font-inter),
    Arial,
    sans-serif;
  color-scheme: dark;
}
.film-gallery__page :is(button, a) {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.film-gallery__page :is(button, a):focus-visible {
  outline: 2px solid white;
  outline-offset: 3px;
}
.film-gallery__page [hidden] {
  display: none !important;
}
.film-gallery__page :is(img, picture) {
  display: block;
  width: 100%;
  height: auto;
}
.film-gallery__page svg {
  flex-shrink: 0;
}
.film-gallery__paging svg {
  width: 19px;
  height: 19px;
  stroke-width: 1.45;
}
.film-gallery__projects,
.film-gallery__eyebrow,
.film-gallery__gallery h2,
.film-gallery__watch,
.film-gallery__vimeo {
  text-transform: uppercase;
  letter-spacing: 0.125em;
  font:
    400 var(--small) / 1.5 var(--font-inter),
    sans-serif;
}
.film-gallery__film {
  display: grid;
  grid-template-columns: 37% minmax(0, 1fr);
  column-gap: 5.2%;
  align-items: center;
  min-height: calc(100svh - var(--head) - var(--nav));
  padding-block: clamp(50px, 6.8vh, 100px) clamp(35px, 5.8vh, 80px);
}
.film-gallery__copy {
  align-self: center;
  padding-bottom: clamp(2rem, 5vw, 4.5rem);
}
.film-gallery__eyebrow,
.film-gallery__gallery h2 {
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  color: var(--muted);
}
.film-gallery__copy h1 {
  font:
    400 clamp(2rem, 3.4vw, 3.35rem) / 1.1 var(--font-dm-sans),
    Arial,
    sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.033em;
  margin: 0.85rem 0 clamp(1.7rem, 2.3vw, 2.35rem);
  text-wrap: balance;
}
.film-gallery__synopsis,
.film-gallery__credit {
  font-size: clamp(1rem, 1.255vw, 1.18rem);
  line-height: 1.63;
  max-width: 36.2ch;
  text-wrap: pretty;
}
.film-gallery__synopsis {
  color: #d2d2d0;
}
.film-gallery__credit {
  margin-top: 1.1em;
  color: #aaa;
  white-space: pre-line;
}
.film-gallery__watch,
.film-gallery__paging,
.film-gallery__controls,
.film-gallery__projects a {
  display: flex;
  align-items: center;
}
.film-gallery__watch {
  gap: 1rem;
  margin-top: clamp(2rem, 3.3vw, 3.7rem);
  min-height: 44px;
  white-space: nowrap;
}
.film-gallery__disc {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: 1px solid #a6a6a6;
  border-radius: 50%;
  transition:
    color 0.2s,
    background 0.2s;
}
.film-gallery__watch:hover .film-gallery__disc,
.film-gallery__watch:focus-visible .film-gallery__disc {
  color: var(--ink);
  background: var(--white);
  border-color: var(--white);
}
.film-gallery__dash {
  width: 23px;
  height: 1px;
  background: #717171;
}
.film-gallery__duration {
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}
.film-gallery__photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(10px, 1.1vw, 18px);
  touch-action: pan-y pinch-zoom;
}
.film-gallery__page .film-gallery__photo {
  display: block;
  width: 100%;
  position: relative;
  aspect-ratio: var(--still-ratio);
  background: #101010;
  cursor: zoom-in;
  touch-action: pan-y pinch-zoom;
  overflow: hidden;
}
.film-gallery__photo img {
  aspect-ratio: var(--still-ratio);
  object-fit: contain;
}
.film-gallery__photo:after,
.film-gallery__photo:before {
  content: "";
  position: absolute;
  bottom: 25px;
  right: 16px;
  display: block;
  height: 1px;
  width: 19px;
  background: white;
  opacity: 0;
  transition: opacity 0.2s;
  filter: drop-shadow(0 0 3px #000);
}
.film-gallery__photo:after {
  transform: rotate(90deg);
}
@media (hover: hover) {
  .film-gallery__photo:hover:after,
  .film-gallery__photo:hover:before {
    opacity: 1;
  }
}
.film-gallery__controls {
  justify-content: space-between;
  margin-top: 12px;
  min-height: 44px;
}
.film-gallery__paging {
  margin-right: -13px;
  gap: 0.45rem;
}
.film-gallery__paging button,
.film-gallery__close {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  transition: opacity 0.18s;
}
.film-gallery__paging button:hover,
.film-gallery__close:hover {
  opacity: 0.7;
}
.film-gallery__counter {
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.72em;
  font:
    400 0.8125rem/1.2 var(--font-inter),
    sans-serif;
  letter-spacing: 0.075em;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
}
.film-gallery__slash {
  color: #656565;
}
.film-gallery__counter > span:first-child {
  color: var(--white);
}
.film-gallery__projects {
  height: var(--nav);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  border-top: 1px solid var(--rule);
  color: #b5b5b5;
}
.film-gallery__projects a {
  min-height: 44px;
  gap: 0.9rem;
  justify-self: start;
}
.film-gallery__projects a:last-child {
  justify-self: end;
}
.film-gallery__projects a:hover {
  color: #fff;
}
.film-gallery__projects svg {
  width: 15px;
  height: 15px;
  stroke-width: 1.45;
}
.film-gallery__projects .film-gallery__all svg {
  width: 14px;
  height: 14px;
}
.film-gallery__projects .film-gallery__all {
  color: #efefed;
}
body:has(.film-gallery__viewer[open]) {
  overflow: hidden;
}
.film-gallery__viewer {
  border: 0;
  color: inherit;
  margin: 0;
  background: var(--ink);
  inset: 0;
  padding: 0;
  max-width: none;
  max-height: none;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}
.film-gallery__viewer::backdrop {
  background: var(--ink);
}
.film-gallery__stage {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  height: 100%;
  padding: 64px 4vw 72px;
}
.film-gallery__close {
  position: absolute;
  right: max(1rem, env(safe-area-inset-right));
  top: max(10px, env(safe-area-inset-top));
  z-index: 1;
}
.film-gallery__close svg {
  width: 24px;
  height: 24px;
  stroke-width: 1.45;
}
.film-gallery__frame {
  touch-action: pan-y pinch-zoom;
  max-height: 100%;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
}
.film-gallery__frame picture {
  width: 100%;
  height: 100%;
  min-height: 0;
}
.film-gallery__frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  max-height: calc(100dvh - 136px);
}
.film-gallery__viewer .film-gallery__paging,
.film-gallery__vimeo {
  position: absolute;
  bottom: max(14px, env(safe-area-inset-bottom));
  margin: 0;
}
.film-gallery__viewer .film-gallery__paging {
  gap: 1.5rem;
}
.film-gallery__vimeo {
  display: grid;
  align-items: center;
  min-height: 44px;
}
.film-gallery__screen {
  width: min(100%, calc((100dvh - 136px) * var(--player-ratio)));
  aspect-ratio: var(--player-ratio);
  display: block;
  color-scheme: normal;
  background: #000;
  border: 0;
  height: auto;
}

@media (max-width: 1100px) {
  .film-gallery__page {
    --small: 0.765rem;
    --nav: 90px;
  }
  .film-gallery__watch {
    gap: 0.8rem;
  }
  .film-gallery__copy {
    padding-bottom: 3.1rem;
  }
}
@media (max-width: 999px) {
  .film-gallery__film {
    grid-template-columns: minmax(0, 1fr) 48.5%;
    column-gap: 6%;
    min-height: auto;
    padding-block: clamp(60px, 11svh, 136px) clamp(48px, 9svh, 116px);
  }
  .film-gallery__photos {
    grid-template-columns: 1fr;
  }
  .film-gallery__photo:not([hidden]) ~ .film-gallery__photo,
  .film-gallery__second {
    display: none;
  }
  .film-gallery__copy h1 {
    font-size: clamp(1.8rem, 4vw, 2.5rem);
  }
  .film-gallery__copy {
    padding-bottom: 3rem;
  }
  .film-gallery__credit {
    margin-top: 1rem;
  }
  .film-gallery__projects {
    letter-spacing: 0.09em;
  }
}

@media (max-width: 900px) {
  .film-gallery__page {
    --pad: max(5.4vw, env(safe-area-inset-left), env(safe-area-inset-right));
  }
}
@media (max-width: 719px) {
  .film-gallery__page {
    --small: 0.75rem;
    --nav: 80px;
    max-width: 444px;
  }
  /* Place the entire still and pager above the description. Reserve space
     for the fixed header and expanded browser controls on first paint. */
  .film-gallery__film {
    --top-space: clamp(3px, 5svh - 30px, 18px);
    --title-gap: clamp(4px, 4svh - 21px, 13px);
    --title-size: clamp(1.75rem, min(9.6vw, 5.13svh), 2.85rem);
    --title-lines: 1;
    --image-gap: clamp(14px, 4svh - 12px, 24px);
    --meta-height: 44px;
    --pager-height: clamp(48px, 7.35svh, 64px);
    --bottom-space: max(12px, env(safe-area-inset-bottom, 0px));
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 0.75rem;
    padding: var(--top-space) 0 34px;
  }
  .film-gallery__page[data-project="sandy-aouad-beauty-of-poverty"] .film-gallery__film,
  .film-gallery__page[data-project="lamborghini-aventador"] .film-gallery__film {
    --title-lines: 2;
  }
  .film-gallery__copy {
    display: contents;
  }
  .film-gallery__eyebrow,
  .film-gallery__gallery h2 {
    font-size: 0.75rem;
  }
  .film-gallery__eyebrow {
    grid-area: 1 / 1;
    letter-spacing: 0.12em;
    text-wrap: balance;
  }
  .film-gallery__copy h1 {
    grid-area: 2 / 1 / 3 / -1;
    font-size: var(--title-size);
    line-height: 1.04;
    margin: var(--title-gap) 0 var(--image-gap);
  }
  .film-gallery__synopsis,
  .film-gallery__credit {
    grid-column: 1 / -1;
    font-size: 1rem;
    line-height: 1.52;
    max-width: 40ch;
  }
  .film-gallery__synopsis {
    grid-row: 4;
    padding-top: clamp(24px, 3.9svh, 38px);
  }
  .film-gallery__credit {
    grid-row: 5;
    margin-top: 0.85em;
  }
  .film-gallery__watch {
    grid-area: 1 / 2;
    min-height: var(--meta-height);
    margin: 0;
    gap: 8px;
    font-size: 0.75rem;
    letter-spacing: 0.11em;
  }
  .film-gallery__watch .film-gallery__verb,
  .film-gallery__watch .film-gallery__dash {
    display: none;
  }
  .film-gallery__watch .film-gallery__disc {
    width: 26px;
    height: 26px;
  }
  .film-gallery__watch svg {
    width: 10px;
    height: 11px;
  }
  .film-gallery__watch .film-gallery__duration {
    letter-spacing: 0.03em;
  }
  .film-gallery__gallery {
    grid-area: 3 / 1 / 4 / -1;
    --still-space: calc(
      100svh - var(--head) - var(--top-space) - var(--meta-height) -
      var(--title-gap) - var(--title-size) * 1.04 * var(--title-lines) -
      var(--image-gap) - var(--pager-height) - var(--bottom-space)
    );
  }
  .film-gallery__photos {
    width: min(100%, max(185px, var(--still-space)) * var(--still-ratio));
    margin-inline: auto;
    grid-template-columns: minmax(0, 1fr);
  }
  .film-gallery__controls {
    margin: 0;
    height: var(--pager-height);
    border-bottom: 1px solid var(--rule);
  }
  .film-gallery__paging {
    gap: 0;
  }
  .film-gallery__projects {
    letter-spacing: 0.07em;
  }
  .film-gallery__projects a {
    gap: 0.35rem;
  }
  .film-gallery__projects .film-gallery__all span {
    display: none;
  }
  .film-gallery__projects .film-gallery__all {
    width: 44px;
    justify-content: center;
  }
  .film-gallery__stage {
    padding-inline: 0;
  }
}
@media (max-width: 719px) and (max-height: 640px) {
  .film-gallery__film {
    --top-space: 0px;
    --title-gap: 3px;
    --title-size: min(9vw, 4.85svh);
    --image-gap: 12px;
    --pager-height: 46px;
  }
}
@media (max-width: 719px) and (max-height: 580px) {
  .film-gallery__page[data-project="sandy-aouad-beauty-of-poverty"] .film-gallery__film,
  .film-gallery__page[data-project="lamborghini-aventador"] .film-gallery__film {
    --title-lines: 1;
    --title-size: clamp(1.125rem, 5.85vw, 1.65rem);
  }
  .film-gallery__copy h1 {
    letter-spacing: 0.018em;
  }
}
@media (max-width: 719px) and (orientation: landscape) {
  .film-gallery__film {
    --title-size: 1.4rem;
  }
  .film-gallery__photos {
    width: min(100%, 72svh * var(--still-ratio));
  }
}
@media (max-width: 370px) {
  .film-gallery__projects a:not(.film-gallery__all) svg {
    display: none;
  }
  .film-gallery__projects a:first-child span {
    max-width: 12ch;
  }
  .film-gallery__counter {
    gap: 0.58em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .film-gallery__page * {
    transition: none !important;
  }
}
.film-gallery__poster {
  display: none;
}
@media (min-width: 720px) and (max-width: 1100px) and (orientation: portrait) {
  .film-gallery__poster {
    display: block;
    position: relative;
    isolation: isolate;
    background: #000;
    aspect-ratio: var(--player-ratio);
    width: 100%;
    overflow: hidden;
    margin-top: clamp(24px, 3.3svh, 48px);
  }
  .film-gallery__poster img {
    object-fit: contain;
    z-index: -1;
  }
  .film-gallery__page[data-kind="video"] .film-gallery__poster::before {
    content: "";
    position: absolute;
    inset: 48% 0 0;
    background: linear-gradient(transparent, rgb(0 0 0 / 65%));
  }
  .film-gallery__poster-action {
    position: absolute;
    bottom: 18px;
    left: 22px;
    display: flex;
    align-items: center;
    gap: 12px;
    text-transform: uppercase;
    font-size: 0.75rem;
    letter-spacing: 0.115em;
  }
  .film-gallery__poster .film-gallery__disc {
    height: 34px;
    width: 34px;
  }
  .film-gallery__film {
    grid-template-columns: minmax(0, 1fr) 51%;
    gap: 6%;
    padding-block: clamp(36px, 6svh, 86px) clamp(26px, 4svh, 64px);
    min-height: calc(100svh - var(--head) - var(--nav) - 40vw - 3.3svh);
  }
  .film-gallery__page[data-kind="video"] .film-gallery__film {
    min-height: calc(100svh - var(--head) - var(--nav) - 51vw - 3.3svh);
  }
  .film-gallery__copy {
    padding-bottom: 3.4rem;
  }
  .film-gallery__watch {
    display: none;
  }
  .film-gallery__photos {
    grid-template-columns: 1fr;
  }
  .film-gallery__photo:not([hidden]) ~ .film-gallery__photo,
  .film-gallery__second {
    display: none;
  }
  .film-gallery__copy h1 {
    font-size: clamp(1.75rem, 4vw, 2.65rem);
  }
}
@media (max-width: 360px) {
  .film-gallery__watch .film-gallery__duration {
    display: none;
  }
  .film-gallery__eyebrow {
    letter-spacing: 0.11em;
  }
}
@media (max-height: 520px) {
  .film-gallery__viewer[data-mode="player"] .film-gallery__stage {
    padding: 0;
  }
  .film-gallery__viewer[data-mode="player"] .film-gallery__screen {
    width: min(100%, calc(100dvh * var(--player-ratio)));
  }
  .film-gallery__viewer[data-mode="player"] .film-gallery__close {
    background: #0a0a0ab0;
    top: 0;
    right: 0;
  }
  .film-gallery__vimeo {
    display: none;
  }
}


/* A triptych is always shown in full, even on the last spread. */
@media (min-width: 720px) {
  .film-gallery__page[data-layout="spreads"] .film-gallery__photos {
    --gutter: clamp(10px, 1.1vw, 18px);
    gap: var(--gutter);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .film-gallery__page[data-layout="spreads"] .film-gallery__photo:not([hidden]) {
    display: block;
  }
  .film-gallery__page[data-layout="spreads"] .film-gallery__second {
    display: inline;
  }
  .film-gallery__page[data-layout="spreads"] .film-gallery__photos[data-solo="true"] .film-gallery__photo {
    left: calc(50% + var(--gutter) / 2);
  }
}

/* One uncropped horizontal still per slide, including the first server render. */
.film-gallery__page[data-layout="landscape"] .film-gallery__photos {
  grid-template-columns: minmax(0, 1fr);
}
@media (max-width: 719px) {
  .film-gallery__page[data-layout="landscape"] .film-gallery__copy h1 {
    font-size: min(var(--title-size), 9.2vw);
  }
}
@media (min-width: 720px) and (max-width: 999px),
  (min-width: 1000px) and (max-width: 1100px) and (orientation: portrait) {
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) .film-gallery__film {
    grid-template-columns: 1fr;
    padding-block: clamp(36px, 5.5svh, 76px) clamp(24px, 4svh, 52px);
    row-gap: clamp(36px, 5svh, 72px);
    min-height: calc(100svh - var(--head) - var(--nav));
    align-content: center;
  }
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) .film-gallery__copy {
    display: grid;
    grid-template-columns: 45% 50%;
    column-gap: 5%;
    grid-template-rows: auto 1fr auto;
    align-items: start;
    padding: 0;
  }
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) .film-gallery__eyebrow {
    font-size: clamp(0.685rem, 1.42vw, 0.78rem);
    margin-top: 0.3rem;
  }
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) h1 {
    grid-column: 1;
    margin: 0.72rem 0 1rem;
    font-size: clamp(2.25rem, 5vw, 3rem);
  }
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) .film-gallery__watch {
    display: flex;
    grid-area: 3 / 1;
    align-self: end;
    margin: 0;
  }
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) .film-gallery__synopsis {
    grid-area: 1 / 2 / 3 / 3;
    max-width: none;
  }
  .film-gallery__page:is([data-layout="spreads"], [data-layout="landscape"]) .film-gallery__credit {
    grid-column: 2;
    margin-top: 0.85rem;
  }
}
@media (min-width: 720px) and (max-width: 999px),
  (min-width: 1000px) and (max-width: 1100px) and (orientation: portrait) {
  .film-gallery__page[data-project="lamborghini-aventador"] h1 {
    font-size: min(4.55vw, 3rem);
  }
}

/* Keep the Ziaire and Forge spreads and widescreen frames visible when a tablet or phone is turned sideways. */
@media (min-width: 720px) and (max-width: 999px) and (orientation: landscape) {
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__film {
    grid-template-columns: 38% minmax(0, 1fr);
    padding-block: 32px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__copy {
    display: block;
    padding-bottom: 44px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__watch {
    margin-top: 20px;
  }
}
@media (orientation: landscape) and (max-height: 520px) {
  .film-gallery__page:is([data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__gallery {
    --visible-stills: 2;
    --spread-gap: 10px;
    min-width: min(100%, 302px);
  }
  .film-gallery__page:is([data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__photos {
    width: min(100%, (100svh - var(--head) - 68px) * var(--still-ratio) * var(--visible-stills) + var(--spread-gap));
    margin-inline: auto;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) {
    max-width: none;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__film {
    grid-template-columns: 36% minmax(0, 1fr);
    grid-template-rows: auto auto auto 1fr auto auto;
    gap: 0 4%;
    padding-block: 10px 32px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__copy {
    display: contents;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__eyebrow {
    grid-area: 1 / 1;
    align-self: end;
    margin-top: 12px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__copy h1 {
    grid-area: 2 / 1;
    font-size: clamp(20px, 4vw, 38px);
    margin-block: 8px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__watch {
    display: flex;
    grid-area: 3 / 1;
    margin: 0;
    gap: 8px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__gallery {
    grid-area: 1 / 2 / 5;
    align-self: start;
    width: min(100%, (100svh - var(--head) - 68px) * var(--still-ratio) * var(--visible-stills, 1) + var(--spread-gap, 0px));
    justify-self: end;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__controls {
    height: 44px;
    margin-top: 4px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__synopsis {
    grid-area: 5 / 1 / 6 / -1;
    max-width: 58ch;
    padding-top: 22px;
  }
  .film-gallery__page:is([data-layout="landscape"], [data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__credit {
    grid-area: 6 / 1 / 7 / -1;
  }
}
@media (max-width: 719px) and (orientation: landscape) and (max-height: 520px) {
  .film-gallery__page:is([data-project="lucent-ziaire-williams"], [data-project="sam-asghari-forge"]) .film-gallery__gallery {
    --visible-stills: 1;
    --spread-gap: 0px;
    min-width: min(100%, 264px);
  }
}

`;
