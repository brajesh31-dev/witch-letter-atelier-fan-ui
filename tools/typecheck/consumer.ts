// Compile the public aggregate declaration consumer; this file is never executed.
import * as UI from "../../index.js";
import { WlaSpecimenDrawer, WlaSpecimenSort, type Specimen, type DrawerSpecimen } from "../../index.js";

const registry: Array<new () => HTMLElement> = Object.values(UI);
const sortableSpecimen: Specimen = { id: "sample-a", name: "Fictional catalog card", category: "paper", count: 2 };
const drawerSpecimen: DrawerSpecimen = { id: "sample-b", name: "Original fictional leaf card", note: "Local archive", glyph: "❧" };
const sorter: HTMLElement = new WlaSpecimenSort();
const drawer: WlaSpecimenDrawer = new WlaSpecimenDrawer();
drawer.specimens = [drawerSpecimen];
const selected: string | null = drawer.selected;
void [registry, sortableSpecimen, sorter, selected];
