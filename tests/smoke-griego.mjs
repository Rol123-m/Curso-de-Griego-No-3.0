import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const html = read("index.html");
const portal = read("student-portal.js");
const app = read("app.js");
const client = read("supabase-client.js");

for (const [name, source] of [["app.js", app], ["student-portal.js", portal], ["supabase-client.js", client]]) {
  new vm.Script(source, { filename: name });
}
for (const [, path] of html.matchAll(/<(?:script|link)\\b[^>]*?(?:src|href)="([^"]+)"/gi)) {
  if (/^(?:https?:)?\\/\\//i.test(path) || path.startsWith("data:")) continue;
  const localPath = path.split("?")[0];
  assert.ok(existsSync(new URL(`../${localPath}`, import.meta.url)), `Falta el recurso local: ${localPath}`);
}
assert.match(portal, /41fd36e7-54c9-45b4-b75c-764199fc309c/, "El portal debe permanecer ligado al curso de Griego.");
assert.match(portal, /teacherLessonTools\\(\\)/, "La pestaña Unidades debe incluir las herramientas docentes.");
assert.match(portal, /teacherForumTool\\(\\)/, "La pestaña Foro debe incluir la creación de temas.");
assert.match(portal, /teacherExamTools\\(\\)/, "La pestaña Evaluaciones debe incluir la creación de pruebas.");
assert.match(portal, /teacherAnnouncementTool\\(\\)/, "La pestaña Avisos debe incluir la publicación de comunicados.");
assert.doesNotMatch(portal, /t\\.push\\(\\['gestion'/, "No debe existir una pestaña general de gestión duplicada.");
assert.ok(portal.indexOf("e.preventDefault();let db=await this.db()") > portal.indexOf("async submit(e){const form=e.target;"), "Los formularios deben cancelar la navegación antes de esperar a Supabase.");
assert.ok(html.includes("student-portal.js?v=20261211-griego-tabs-1"), "El HTML debe cargar el portal actualizado.");
assert.ok(html.includes("styles.css?v=20261211-griego-tabs-1"), "El HTML debe cargar los estilos actualizados.");
assert.doesNotMatch(client, /service_role|sb_secret_/i, "Nunca exponer claves secretas en el frontend.");
console.log("OK: recursos locales, sintaxis JS, aislamiento del curso y herramientas docentes por pestaña.");
