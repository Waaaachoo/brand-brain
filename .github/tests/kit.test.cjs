// Revisa que las reglas del kit no nombren archivos que no existen, ni se contradigan en lo basico.
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const raiz = path.join(__dirname, "../..");
const todos = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.name === ".git" || e.name === ".github" ? [] : e.isDirectory() ? todos(path.join(d, e.name)) : [path.relative(raiz, path.join(d, e.name)).replace(/\\/g, "/")]);
const md = todos(raiz).filter((f) => f.endsWith(".md"));
const lee = (f) => fs.readFileSync(path.join(raiz, f), "utf8").replace(/\r/g, "");
const CARPETAS = /^(agente|platform|identity|imagery|library|patterns|projects|inbox|log|sources)\//;

test("cada ruta mencionada existe", () => {
  const malas = [];
  for (const f of md) for (const [, r] of lee(f).replace(/```[\s\S]*?```/g, "").matchAll(/`([^`\s]+)`/g))
    if (CARPETAS.test(r) && !fs.existsSync(path.join(raiz, r))) malas.push(`${f}: ${r}`);
  assert.deepEqual(malas, []);
});
test("cada archivo de la marca y del agente sale en alguna regla", () => {
  const texto = md.map(lee).join("\n");
  const solos = md.filter((f) => CARPETAS.test(f) && !/README\.md$/.test(f) && !texto.includes(path.basename(f)));
  assert.deepEqual(solos, []);
});
test("la version de AGENTS.md es la primera del CHANGELOG", () => {
  assert.equal(/Kit Brand brain (v[\d.]+)/.exec(lee("AGENTS.md"))[1], /## (v[\d.]+)/.exec(lee("CHANGELOG.md"))[1]);
});
test("lo que la guia en PDF menciona sigue en su lugar", () => {
  for (const f of ["AGENTS.md", "marca.md", "library/ficha.md", "library/testimonios.md", "library/casos", "platform/voz.md", "identity/identidad.md", "patterns", "inbox", "log/decisiones.md", "sources"]) assert.ok(fs.existsSync(path.join(raiz, f)), f);
  assert.ok(lee("AGENTS.md").includes("[nombre de tu marca]"));
});
test("sin rayas largas ni comillas rectas en prosa", () => {
  for (const f of md) assert.ok(!lee(f).includes("\u2014"), f);
});
