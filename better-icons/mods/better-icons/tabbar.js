// Herdr's `tabs` bar (herdr-app 0.1.15, Apache-2.0) with better-icons' glyphs
// on its Files and Changes buttons. Changes from the original are marked "better-icons".
// better-icons: tabs wrap onto more lines (the block grows to fit) and drag with a drop
// line, after munza/herdr-mods better-tabs views/tab-bar.js and views/drags.js (Apache-2.0).

import { View, div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { spaces, panes, run, openOverlay, theme, window, shared, layout, settings } from "herdr";

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

const TAB_HEIGHT = 29;
const TAB_GAP = 6; // Room for the drop line between two tabs.
const BAR_HEIGHT = 42;
const BAR_PADDING = BAR_HEIGHT - TAB_HEIGHT;
const DRAG_DELAY_MS = 250; // A press has to last this long and move this far to drag,
const DRAG_DISTANCE = 8; // so a click that slips stays a click.
const afterMiddle = (e) => (e.local_position?.x ?? 0) > (e.bounds?.width ?? Infinity) / 2;

// Herdr's one-based tab.move index for dropping `id` before or after `target`.
export function tabMoveIndex(tabs, id, target, after) {
  const from = tabs.findIndex((c) => c.id === id), to = tabs.findIndex((c) => c.id === target);
  if (from < 0 || to < 0) return null;
  const boundary = to + (after ? 1 : 0);
  const destination = boundary - (from < boundary ? 1 : 0);
  return destination === from ? null : destination + 1;
}

export default class Tabs extends View {
  init() {
    this.drag = null; // { id, label, space, start, point, at, active, target: { id, after } }
    this.panels = JSON.parse(localStorage.getItem("panels") ?? "{}");
  }

  // Only the layout can make the bar taller. Sizes come scaled by zoom; layout sizes are at zoom 1.
  fitHeight(size) {
    const height = Math.max(BAR_HEIGHT, Math.round(size.height / (settings().zoom || 1)) + BAR_PADDING);
    if (height === this.barHeight) return;
    this.barHeight = height;
    run("layout.resize", { id: "tabs", px: height });
  }

  pressTab(c, e, cx) {
    cx.stop_propagation();
    if (e.click_count === 2) { this.drag = null; run("tab.rename", { id: c.id }); return; }
    const point = e.position ?? { x: 0, y: 0 };
    this.drag = { id: c.id, label: c.label, space: spaces().find(p => p.active)?.id, start: point, point, at: Date.now(), active: false, target: null };
  }

  movePointer(e, cx, c = null) {
    if (e.bounds && !c) this.bounds = e.bounds;
    const d = this.drag;
    if (!d) return;
    d.point = e.position ?? d.point;
    d.active ||= Date.now() - d.at >= DRAG_DELAY_MS && Math.hypot(d.point.x - d.start.x, d.point.y - d.start.y) >= DRAG_DISTANCE;
    if (!d.active) return;
    if (c) d.target = { id: c.id, after: afterMiddle(e) };
    cx.notify();
  }

  release(cx, c = null) {
    const d = this.drag;
    this.drag = null;
    if (!d) return;
    const space = spaces().find(p => p.active);
    if (space?.id === d.space) {
      if (d.active && d.target) {
        const index = tabMoveIndex(space.tabs ?? [], d.id, d.target.id, d.target.after);
        if (index !== null) run("tab.move", { id: d.id, index });
      } else if (!d.active && c?.id === d.id) run("tab.select", { id: c.id });
    }
    cx.notify();
  }

  cancel(cx) {
    if (!this.drag) return;
    this.drag = null;
    cx.notify();
  }

  // A copy of the tab follows the pointer, offset so it never covers the drop target.
  preview(t) {
    const d = this.drag;
    if (!d?.active) return null;
    const width = Math.min(200, Math.max(90, String(d.label).length * 8 + 32));
    const x = d.point.x - (this.bounds?.x ?? 0), y = d.point.y - (this.bounds?.y ?? 0);
    const left = x + width + 12 < (this.bounds?.width ?? 1200) ? x + 12 : Math.max(0, x - width - 12);
    return h_flex().id("drag-preview").absolute().left(left).top(Math.max(2, y - TAB_HEIGHT / 2)).h(TAB_HEIGHT).w(width).px(9)
      .items_center().rounded(7).border(1).border_color(t.accent).bg(t.raised).text_color(t.foreground).opacity(0.95)
      .child(div().min_w(0).truncate().child(d.label));
  }

  // The side panel is remembered per space: switching shows that space's choice
  // (closed if it never had one), and opening or closing it records it.
  syncPanel(space, panel, body, enabled) {
    if (!space || !panel) return;
    const now = panel.hidden ? null : body?.active ?? null;
    if (space.id !== this.space) {
      const first = this.space === undefined;
      this.space = space.id; this.pending = null;
      if (!(first && !(space.id in this.panels))) {
        const stored = this.panels[space.id] ?? null, want = enabled.includes(stored) ? stored : null;
        if (want !== now) {
          this.pending = { want, until: Date.now() + 1000 };
          if (want) { run("layout.select", { stack: "panel-body", child: want }); run("layout.show", { id: "panel" }); }
          else run("layout.hide", { id: "panel" });
          return;
        }
      }
    }
    // Until the restore lands (or something else won), the old state isn't a choice.
    if (this.pending) {
      if (this.pending.want !== now && Date.now() < this.pending.until) return;
      this.pending = null;
    }
    if (this.panels[space.id] === now) return;
    this.panels[space.id] = now;
    localStorage.setItem("panels", JSON.stringify(this.panels));
  }

  render() {
    const t = theme();
    const space = spaces().find(p => p.active);
    const shown = space?.tabs ?? [];
    const stop = (_e, cx) => cx.stop_propagation();
    const button = (id, label, action) => div().id(id).size(26).flex_none().flex().items_center().justify_center().rounded(6).text_color(t.dim).hover(s => s.bg(t.hover).text_color(t.foreground))
      .on_mouse_down("left", stop).on_click(action).child(label);
    const drag = this.drag;
    const item = (c) => {
      const program = panes().find(p => p.tab === c.id && p.program?.agent)?.program ?? panes().find(p => p.tab === c.id)?.program;
      const name = /^tb\d+$/.test(c.name) ? program?.name ?? "Terminal" : c.name;
      const target = drag?.active && drag.target?.id === c.id ? drag.target : null;
      return h_flex().id(`tab-${c.id}`).relative().h(TAB_HEIGHT).px(10).gap(7).rounded(7).items_center().flex_none().text_size(12.8)
        .border(1).border_color(c.active ? t.border : t.chrome).bg(c.active ? t.raised : t.chrome).text_color(c.active ? t.foreground : t.muted)
        .hover(s => s.bg(t.hover))
        .when(drag?.active && drag.id === c.id, el => el.opacity(0.35))
        .on_mouse_down("left", (e, cx) => this.pressTab({ id: c.id, label: name }, e, cx))
        .on_mouse_move((e, cx) => this.movePointer(e, cx, c))
        .on_mouse_up("left", (e, cx) => { cx.stop_propagation(); this.movePointer(e, cx, c); this.release(cx, c); })
        .on_mouse_down("right", (_e, cx) => { cx.stop_propagation(); this.cancel(cx); openOverlay({ mod: "menu", kind: "popup", width: 200, props: { tab: "tab", target: { id: c.id, space: space.id } } }); })
        .when(Boolean(program?.icon), el => el.child(program.tint ? svg(program.icon).size(14).text_color(t.muted) : image(program.icon).size(14)))
        .child(div().max_w(170).truncate().child(c.zoomed ? `${name} Z` : name))
        .when(c.status === "working", el => el.child(svg("mods/workspace-chrome/spinner.svg").size(12).flex_none().text_color(t.working).spin(900)))
        .when(c.status === "blocked" || c.status === "done", el => el.child(div().size(6).rounded(3).bg(t[c.status])))
        .when(c.active, el => el.child(div().id(`close-${c.id}`).text_color(t.dim).on_mouse_down("left", stop).on_mouse_up("left", stop).on_click((_e, cx) => { cx.stop_propagation(); run("tab.close", { id: c.id }); }).child(svg("mods/pane/close.svg").size(12))))
        .when(Boolean(target), el => el.child(div().absolute().top(2).bottom(2).w(2).rounded(1).bg(t.accent)
          .when(target.after, l => l.right(-4)).when(!target.after, l => l.left(-4))));
    };
    // Dropping a tab on the + puts it last.
    const last = shown.at(-1), asLast = (e) => ({ ...e, local_position: { x: Infinity }, bounds: { width: 0 } });
    const newTab = button("tab-new", "+", () => openOverlay({ mod: "new-menu", kind: "popup", width: 250, height: 512 }))
      .when(Boolean(last), el => el
        .on_mouse_move((e, cx) => this.movePointer(asLast(e), cx, last))
        .on_mouse_up("left", (e, cx) => { if (!this.drag) return; cx.stop_propagation(); this.movePointer(asLast(e), cx, last); this.release(cx); }));
    const root = layout(), sidebar = find(root, "sidebar"), w = window();
    // Old saved rails and a dragged-narrow sidebar can be smaller than the window buttons.
    const lightsPadding = w?.platform === "macos" && w.titlebar === "none" && !w.fullscreen && root?.traffic_lights
      ? Math.max(10, (root.traffic_lights[0] + 64) / settings().zoom - (sidebar?.hidden ? 0 : sidebar?.size?.px ?? 0))
      : 10;
    const panel = find(root, "panel"), body = find(root, "panel-body");
    const prs = !!find(root, "pull-requests"); // better-icons: Branch PR's block, when the layout has one
    const enabled = [...(shared("workspace.panels") ?? ["files", "changes"]), ...(prs ? ["pull-requests"] : [])];
    this.syncPanel(space, panel, body, enabled);
    const panelButton = (id, label, icon) => {
      const on = panel && !panel.hidden && body?.active === id;
      return h_flex().id(`panel-${id}`).h(26).px(8).gap(5).flex_none().items_center().rounded(6)
        .text_size(12).bg(on ? t.selected : t.chrome).text_color(on ? t.foreground : t.muted)
        .hover(s => s.bg(t.hover)).on_mouse_down("left", stop)
        .on_click(() => {
          if (on) run("layout.hide", { id: "panel" });
          else { run("layout.select", { stack: "panel-body", child: id }); run("layout.show", { id: "panel" }); }
        }).child(svg(icon).size(14)).child(label);
    };
    const bar = h_flex().id("tab-bar").relative().size_full().min_w(0).px(10).pl(lightsPadding).pt(BAR_PADDING / 2).gap(3).items_start().bg(t.chrome).border_b(1).border_color(t.border)
      .on_mouse_move((e, cx) => this.movePointer(e, cx))
      .on_mouse_up("left", (_e, cx) => this.release(cx))
      .on_mouse_down_out((_e, cx) => this.cancel(cx))
      .on_hover((hovered, cx) => { if (!hovered) this.cancel(cx); })
      .on_scroll_wheel(e => { if (Math.abs(e.delta.y) >= 1) run(e.delta.y > 0 ? "tab.prev" : "tab.next"); })
      // better-icons: tabs wrap; the + stays after the last one.
      .child(h_flex().id("tab-list").flex_1().min_w(0).flex_wrap().items_center().gap(TAB_GAP)
        .on_size_change((size) => this.fitHeight(size))
        .children(shown.map(item)).child(newTab))
      .child(h_flex().h(TAB_HEIGHT).flex_none().gap(3).items_center()
      .when(enabled.includes("files"), el => el.child(panelButton("files", "Files", "mods/better-icons/icons/files.svg") /* better-icons */))
      .when(enabled.includes("changes"), el => el.child(panelButton("changes", "Changes", "mods/better-icons/icons/octicon-git-compare.svg") /* better-icons */))
      .when(prs, el => el.child(panelButton("pull-requests", "PRs", "mods/branch-pr/icons/pull-request.svg") /* better-icons */))
      .when(w?.buttons, el => el.child(button("minimize", w.platform === "windows" ? svg("mods/tabs/win-min.svg").size(16) : "−", () => run("window.minimize")))
        .child(button("maximize", w.platform === "windows" ? svg(`mods/tabs/${w.maximized ? "win-restore" : "win-max"}.svg`).size(16) : "□", () => run("window.maximize")))
        .child(button("close-window", w.platform === "windows" ? svg("mods/tabs/win-close.svg").size(16) : svg("mods/pane/close.svg").size(13), () => run("window.close")))));
    const preview = this.preview(t);
    return preview ? bar.child(preview) : bar;
  }
}
