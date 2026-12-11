import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const html = read("index.html");
const portal = read("student-portal.js");
const app = read("app.js");
const client = read("supabase-client.js");

for (const [name, source] of [["app.js", app], ["student-portal.js", portal], ["supabase-client.js", client]]) {
  new vm.Script(source, { filename: name });
}
for (const path of ["styles.css", "supabase-client.js", "app.js", "student-portal.js", "mas logos.jpeg"]) {
  assert.ok(existsSync(new URL("../" + path, import.meta.url)), "Falta el recurso local: " + path);
}
assert.ok(portal.includes("41fd36e7-54c9-45b4-b75c-764199fc309c"), "El portal debe permanecer ligado al curso de Griego.");
assert.ok(app.includes("async cargarUsuarioAutenticado(user, db)"), "La restauración debe reconstruir el usuario autenticado.");
assert.ok(app.includes("db.auth.getUser(session.access_token)"), "La sesión persistida debe verificarse en el servidor.");
assert.ok(app.includes("await this.cargarUsuarioAutenticado(authData.user, db)"), "El usuario y su matrícula deben restaurarse antes de mostrar el campus.");
assert.ok(!app.includes("localStorage.removeItem('usuarioActual');\\n        localStorage.removeItem('autenticado');\\n        try {"), "La verificación no debe borrar la identidad local en cada recarga.");
assert.ok(html.includes("app.js?v=20261212-session-restore-1"), "El HTML debe cargar la corrección de restauración de sesión.");

const styles = read("styles.css");
assert.ok(styles.includes(".gp-brand-logo") && styles.includes("border-radius:50%!important"), "El logotipo del campus debe tener formato circular.");
assert.ok(portal.includes("async navigateResource(delta)"), "El modal debe permitir avanzar y retroceder entre recursos de una lección.");
assert.ok(portal.includes("data-resource-nav"), "El modal debe mostrar controles de navegación.");
assert.ok(portal.includes("teacherLessonTools(){"), "La pestaña Unidades debe incluir las herramientas docentes.");
assert.ok(portal.includes("teacherForumTool(){"), "La pestaña Foro debe incluir la creación de temas.");
assert.ok(portal.includes("teacherExamTools(){"), "La pestaña Evaluaciones debe incluir la creación de pruebas.");
assert.ok(portal.includes("teacherAnnouncementTool(){"), "La pestaña Avisos debe incluir la publicación de comunicados.");
assert.ok(!portal.includes("t.push(['gestion'"), "No debe existir una pestaña general de gestión duplicada.");
assert.ok(portal.indexOf("e.preventDefault();let db=await this.db()") > portal.indexOf("async submit(e){const form=e.target;"), "Los formularios deben cancelar la navegación antes de esperar a Supabase.");
assert.ok(html.includes("student-portal.js?v=20261211-griego-logo-modal-3"), "El HTML debe cargar el portal actualizado.");
assert.ok(html.includes("styles.css?v=20261211-griego-logo-modal-2"), "El HTML debe cargar los estilos actualizados.");
assert.ok(!client.includes("service_role") && !client.includes("sb_secret_"), "Nunca exponer claves secretas en el frontend.");
console.log("OK: recursos locales, sintaxis JS, aislamiento del curso y herramientas docentes por pestaña.");
