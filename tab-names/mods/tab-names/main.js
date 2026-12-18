// tab-names: tabs named after what runs in them. An agent takes its title (or its
// name when the title says nothing), a shell its folder, another program its name.
// A name you type is kept; renaming a tab to nothing hands it back.
// Draws nothing: a layout runs it as an empty floating block.

import { View, div } from "gpui-kit";
import { nameMethods } from "./names.js";

export default class TabNames extends View {
  init(_props, cx) {
    // Renames are commands, so they run from a timer, never from render.
    cx.timer.every(300, () => this.nameTabs());
  }

  render() {
    return div();
  }
}

Object.assign(TabNames.prototype, nameMethods);
