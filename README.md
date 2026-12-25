# Witch Letter Atelier

An independent, unofficial web-component collection inspired by the gentle fantasy correspondence atmosphere of *Hello, I Am a Witch and My Crush Wants Me to Make a Love Potion!* (Fall 2026). This project is an original design study, not an official franchise product. No canonical artwork, logos, characters, audio, or potion instructions are included. The visual direction is inked botanical stationery, warm paper, postal seals, and gentle letter choreography.

## Project status

This is the development foundation, not a finished library. The target is **97 independent components** (one random integer drawn within the requested 25–250 range). The gallery must not represent components as complete before they exist and have passed their checks.

## Contents

- [Design language](#design-language)
- [Component contracts](#component-contracts)
- [Interaction and accessibility](#interaction-and-accessibility)
- [Distribution](#distribution)
- [Quality gates](#quality-gates)
- [Rights and attribution](#rights-and-attribution)

## Design language

Every interaction belongs to the original fictional atelier scene: selection becomes a pressed leaf, a decision becomes a wax-seal stamp, a transfer becomes an envelope traveling between shelves. The same visual vocabulary makes controls discoverable, but each interaction has its own distinct functional contract. A component may be used without its scene decoration.

Paper, ink, muted sage, and dark rose are paired with carefully visible focus outlines. Typography uses system serif and sans-serif families to avoid third-party asset dependencies. Patterns and textures are created in the source as original artwork; nothing is sourced from promotional material. 

## Component contracts

The architecture uses native custom elements, with scoped styling, public properties and attributes, composed custom events, documented parts and slots, and no global event installation. Each control belongs in its own directory with its independently importable implementation, API declarations, usage examples, and test specifications. Every control supports repeat instantiation in separate host elements without state leakage. Event payloads should be JSON-compatible and state updates should be independently usable in applications. Components should not require a shared global store.

Components are organized into five functional neighborhoods: correspondence, botanical archive, reading room, parcel dispatch, and atelier planning. These are planned categories, not claims of implemented functionality. 

## Interaction and accessibility

Mouse interaction must have equivalent keyboard controls. Native controls are preferred over hand-built approximations. Visible focus, clear accessible names, predictable tab order, and actionable state feedback are essential. Motion must respond to reduced-motion preferences and may not be required to interpret a control. All text should be readable without animations, illustration, sound, or color alone. Validate keyboard paths, independent instances, lifecycle reconnects, invalid input, and state serialization before marking a component complete. No autoplaying sound is included.

## Distribution

GitHub Pages is the eventual gallery target; a public URL is not claimed until deployed and checked. GitHub Packages is the planned distribution path for original code only. No public npm registry upload is intended. A future package command will use the authenticated GitHub npm registry and scope-specific package name, after actual publishing and verification.

## Quality gates

- Keep main as the single branch and one genuine changed file per commit.
- Verify functionality through the public component entry point, not just source syntax.
- Document unsupported browser or assistive technology cases honestly.
- Preserve valid security checks and report actual dependency audit status.
- Publish releases, Pages and packages only after respective artifact and deployment checks pass.

## Rights and attribution

The anime is used solely as thematic reference, identified by its title. The series and associated names and marks remain the property of their respective holders. Original source code will use the MIT license; this does not grant rights to any third-party marks or works. Original illustrations and optional media require independent provenance records and will be excluded from code-only packages.

Trend reference: [Anime Trending, Fall 2026 Week 11 chart, December 20](https://www.animetrending.com/charts/top-anime/2026-12-20).
