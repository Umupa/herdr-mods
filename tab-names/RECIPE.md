# Tab Names

Names each tab after what runs in it, from a 300ms timer, never from render.

**What it does:**

- An agent's tab takes the agent's terminal title, without the status glyph some agents put in front; a title that is empty, a path, or only the folder gives way to the agent's name. A shell's tab takes its folder (`~` at home), another program's its name. With several panes, an agent outranks a program, a program a shell.
- The names it set are kept in `shared("tab-names.names")`. A tab whose name differs from what it set is the person's, and is left alone. Renaming a tab to nothing hands it back.
- Logic is munza/herdr-mods' `better-tabs/actions/names.js`; see NOTICE.

**Install:**

1. Copy `mods/tab-names` into `~/.config/herdr-app/mods/` and run `herdr-app check` on it.
2. It draws nothing. Add it to a layout the person owns as an empty floating block. If the shown layout is shipped, clone it first.

   ```json
   "floating": [{ "id": "tab-names", "content": { "mod": "tab-names" }, "edge": "bottom", "align": "start" }]
   ```

**Watch out:**

- Don't run it beside Better Tabs with auto names on: both rename tabs.

**Done when:** a new tab with a shell is named after its folder within a second, and an agent's tab after its topic once it has one.
