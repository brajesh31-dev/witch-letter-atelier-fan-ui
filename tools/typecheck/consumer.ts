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

// Final aggregate preserves two different WorkroomTask shapes via an explicit alias.
import { WlaWorkroomBoard, WlaWorkroomChecklist, type WorkroomTask, type ChecklistTask } from "../../index.js";
const boardTask: WorkroomTask = { id: "board-note", title: "Fictional board note", status: "waiting" };
const checklistTask: ChecklistTask = { id: "check-note", label: "Fictional checklist note", requires: [] };
const board = new WlaWorkroomBoard();
const checklist = new WlaWorkroomChecklist();
board.tasks = [boardTask];
checklist.tasks = [checklistTask];
const blocked: string[] = checklist.blocked;
void blocked;
