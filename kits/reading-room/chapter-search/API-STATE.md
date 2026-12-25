# Chapter Search — API and state

## Context and public behavior

Find fictional supplied chapter titles/excerpts and inspect highlighted literal matches without running regular expressions or fetching book data.

chapters≤200 unique IDs/title≤180/excerpt≤1000, query≤80. Match literal ASCII A–Z case-insensitive, all other code points compared as supplied. Titles/excerpts get mark elements around nonoverlapping matches via DOM text nodes; matchedChapters copied records. User input/clear emits wla-chapter-search-change previous,query,matchedIds.

## Native API compatibility

The unpublished source uses `matchedChapters` for result records, leaving native DOM `Element.matches(selector)` available. No historical Chapter Search package version is being replaced; verify actual first publication before installing.

## Exact typed surface

The module registers `wla-chapter-search`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ChapterSearchItem {id:string;title:string;excerpt:string}
export declare class WlaChapterSearch extends HTMLElement { chapters:ChapterSearchItem[];query:string;readonly matchedChapters:ChapterSearchItem[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-chapter-search": WlaChapterSearch } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: PAPER matches3 and actual mark paper, companion empty query; keeper matches archive; replace title <img>/excerpt <script> text, query <script> creates literal mark silently; disabled clear ignored; reconnect clears and focuses input.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
