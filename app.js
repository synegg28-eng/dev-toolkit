"use strict";
const tools = [
  { id:"json", name:"JSON formatter", description:"Validate JSON and format it for readability, or remove unnecessary whitespace.", actions:[["format","Pretty print"],["minify","Minify"]], example:()=> '{"project":"dev-toolkit","tools":["JSON","Base64","URL"],"openSource":true}' },
  { id:"base64", name:"Base64 converter", description:"Encode or decode UTF-8 text. Base64 is not encryption.", actions:[["encode","Encode"],["decode","Decode"]], example:a=>a==="decode"?"SGVsbG8sIHdvcmxkIQ==":"Hello, world!" },
  { id:"url", name:"URL encoder", description:"Convert a string to or from a percent-encoded URL component.", actions:[["encode","Encode component"],["decode","Decode component"]], example:a=>a==="decode"?"hello%20world%20%26%20friends":"hello world & friends" },
  { id:"timestamp", name:"Unix timestamp", description:"Convert Unix timestamps and ISO 8601 dates. Include a timezone in date input for consistent results.", actions:[["seconds","Seconds → ISO date"],["milliseconds","Milliseconds → ISO date"],["from-date","ISO date → seconds"]], example:a=>a==="from-date"?"2025-01-01T00:00:00Z":a==="milliseconds"?"1735689600000":"1735689600" },
  { id:"text", name:"Text tools", description:"Count words, characters and bytes, transform case, sort lines or remove duplicate lines.", actions:[["stats","Text statistics"],["uppercase","Uppercase"],["lowercase","Lowercase"],["unique-lines","Remove duplicate lines"],["sort-lines","Sort lines"]], example:()=> "banana\napple\nbanana\norange" },
  { id:"uuid", name:"UUID generator", description:"Generate random version 4 UUIDs. Enter a count between 1 and 100.", actions:[["generate","Generate UUID v4"]], example:()=> "3" }
];
const byId = id => document.getElementById(id);
const input = byId("input"), output = byId("output"), action = byId("action"), status = byId("status"), nav = byId("tool-nav");
let current = tools[0];
const drafts = new Map();
function announce(message, error=false) {
  status.textContent = message;
  status.classList.toggle("error", error);
}
function selectTool(tool) {
  drafts.set(current.id, {input:input.value, action:action.value});
  current = tool;
  for (const b of nav.querySelectorAll("button")) {
    b.setAttribute("aria-current", String(b.dataset.tool === tool.id));
  }
  byId("tool-title").textContent = tool.name;
  byId("tool-description").textContent = tool.description;
  action.replaceChildren(...tool.actions.map(([value,label]) => new Option(label,value)));
  const saved = drafts.get(tool.id);
  input.value = saved?.input || "";
  if (saved && tool.actions.some(a=>a[0]===saved.action)) action.value = saved.action;
  input.placeholder = tool.id==="uuid" ? "Number of UUIDs (default 1)" : "Paste your input here";
  output.value = "";
  announce("");
}
for (const tool of tools) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = tool.name;
  button.dataset.tool = tool.id;
  button.addEventListener("click", () => selectTool(tool));
  nav.append(button);
}
function run() {
  try {
    output.value = DevUtils[current.id](input.value,action.value);
    announce("Done.");
  } catch(error) {
    output.value = "";
    announce(error.message || "Unable to process input.",true);
  }
}
byId("run").addEventListener("click",run);
byId("example").addEventListener("click",()=>{input.value=current.example(action.value);run()});
byId("clear").addEventListener("click",()=>{input.value="";output.value="";announce("Cleared.");input.focus()});
action.addEventListener("change",()=>{output.value="";announce("")});
input.addEventListener("input",()=>{output.value="";announce("")});
byId("copy").addEventListener("click",async()=>{
  if (!output.value) return announce("Run a tool first.",true);
  try { await navigator.clipboard.writeText(output.value);announce("Copied."); }
  catch { output.focus();output.select();announce("Output selected. Press Ctrl+C or Command+C to copy."); }
});
input.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();run()}});
selectTool(tools[0]);
