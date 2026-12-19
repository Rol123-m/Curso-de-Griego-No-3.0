(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const state = { user:null, profile:null, courses:[], students:[], staff:[], requests:[], enrollments:[], courseTeachers:[], identityRecords:[], currentRequest:null, forms:[], formFields:[], activeForm:null };
  const supa = () => window.vpsSupabase;
  const notify = (msg, error=false) => { const el=$("#global-message"); el.textContent=msg; el.classList.remove("hidden","notice-error","notice-success"); el.classList.add(error?"notice-error":"notice-success"); setTimeout(()=>el.classList.add("hidden"),6500); };
  const initials = (name) => String(name||"?").trim().split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toUpperCase();
  const labelStatus = s => ({received:"Recibida",under_review:"En revisión",approved:"Aprobada",rejected:"Rechazada",account_created:"Cuenta creada",active:"Activa",suspended:"Suspendida",published:"Publicado",draft:"Borrador"}[s]||s||"—");
  const courseName = id => state.courses.find(c=>c.id===id)?.name || "Curso";
  async function callAdmin(action, payload={}) {
    const {data:{session},error:sessionError}=await supa().auth.getSession();
    if(sessionError) throw new Error("No se pudo comprobar la sesión: "+sessionError.message);
    let activeSession=session;
    if(activeSession?.expires_at && activeSession.expires_at*1000 <= Date.now()+30000){
      const refreshed=await supa().auth.refreshSession();
      if(refreshed.error) throw new Error("La sesión expiró. Vuelve a entrar al panel.");
      activeSession=refreshed.data.session;
    }
    if(!activeSession?.access_token) throw new Error("La sesión no está activa. Vuelve a entrar al panel.");
    const {data,error}=await supa().functions.invoke("manage-accounts",{
      body:{action,...payload},
      headers:{Authorization:"Bearer "+activeSession.access_token}
    });
    if(error){
      let serverMessage="";
      try{const response=error.context?.clone?.();if(response)serverMessage=(await response.json())?.error||"";}catch(_){}
      throw new Error(serverMessage||error.message||"No se pudo completar la operación.");
    }
    if(data?.error) throw new Error(data.error);
    return data;
  }
  async function start() {
    await window.VPS_SUPABASE_READY;
    const {data:{session},error}=await supa().auth.getSession();
    if(error) throw error;
    if(!session){showLogin();return;}
    await verifyAndLoad();
  }
  function showLogin(){ $("#login-screen").classList.remove("hidden"); $("#admin-app").classList.add("hidden"); }
  function showApp(){ $("#login-screen").classList.add("hidden"); $("#admin-app").classList.remove("hidden"); }
  async function verifyAndLoad(){
    const {data:{user},error}=await supa().auth.getUser();
    if(error||!user){
      await supa().auth.signOut();
      showLogin();
      return;
    }
    const {data:profile,error:profileError}=await supa().from("profiles").select("*").eq("id",user.id).maybeSingle();
    if(profileError){
      await supa().auth.signOut();
      showLogin();
      $("#login-message").textContent="No se pudo verificar tu perfil. Vuelve a iniciar sesión: "+profileError.message;
      return;
    }
    if(!profile||profile.role!=="direccion"||profile.direction_title!=="director_general"||profile.account_status!=="active"||profile.is_active!==true){
      await supa().auth.signOut();
      showLogin();
      $("#login-message").textContent="Esta cuenta no tiene permisos de Director General.";
      return;
    }
    state.user=user;state.profile=profile;showApp();
    try{await loadAll();const requested=new URLSearchParams(location.search).get("view");if(["overview","requests","students","courses","forms","staff","account"].includes(requested))openView(requested);}
    catch(err){notify("Sesión activa. No se pudieron cargar algunos datos: "+err.message,true);}
  }
  async function loadAll(){
    const [courses,students,staff,requests,enrollments,courseTeachers,forms,identityRecords]=await Promise.all([
      supa().from("courses").select("*").order("name"),
      supa().from("profiles").select("*").eq("role","estudiante").order("full_name"),
      supa().from("profiles").select("*").in("role",["profesor","direccion"]).order("full_name"),
      supa().from("registration_submissions").select("id,course_id,email,submitted_data,status,profile_id,submitted_at").order("submitted_at",{ascending:false}),
      supa().from("enrollments").select("id,course_id,student_id,status"),
      supa().from("course_teachers").select("course_id,teacher_id"),
      supa().from("registration_forms").select("*").order("updated_at",{ascending:false}),
      supa().from("student_identity_records").select("student_id,identity_number,country")
    ]);
    for(const [name,res] of Object.entries({courses,students,staff,requests,enrollments,courseTeachers,forms,identityRecords})) if(res.error) throw new Error(name+": "+res.error.message);
    const courseMap=new Map((courses.data||[]).map(c=>[c.id,c]));
    const normalizedRequests=(requests.data||[]).map(r=>({...r,courses:courseMap.get(r.course_id)||null}));
    Object.assign(state,{courses:courses.data||[],students:students.data||[],staff:staff.data||[],requests:normalizedRequests,enrollments:enrollments.data||[],courseTeachers:courseTeachers.data||[],forms:forms.data||[],identityRecords:identityRecords.data||[]});
    renderOverview();renderRequests();renderStudents();renderStaff();renderCourses();populateCourseFilters();renderFormCourseOptions();
    if($("#account-username")) $("#account-username").textContent="Usuario: "+(state.profile?.username||"sin usuario");
  }
  function renderOverview(){
    $("#stat-students").textContent=state.students.length;
    $("#stat-teachers").textContent=state.staff.filter(x=>x.role==="profesor").length;
    $("#stat-pending").textContent=state.requests.filter(x=>["received","under_review"].includes(x.status)).length;
    $("#stat-enrollments").textContent=state.enrollments.filter(x=>x.status==="active").length;
    $("#pending-count").textContent=state.requests.filter(x=>["received","under_review"].includes(x.status)).length;
    $("#course-cards").innerHTML=state.courses.map(c=>`<article class="course-card"><div class="course-symbol">${c.language==="he"?"א":"Α"}</div><div><h3>${esc(c.name)}</h3><p>${state.enrollments.filter(e=>e.course_id===c.id&&e.status==="active").length} matrículas activas</p></div><span class="status-pill">${esc(labelStatus(c.status))}</span></article>`).join("")||'<div class="empty-state">No hay cursos configurados.</div>';
  }
  function renderRequests(){
    const q=($("#request-search")?.value||"").toLowerCase(),filter=$("#request-filter")?.value||"all";
    const rows=state.requests.filter(r=>{
      const d=r.submitted_data||{},name=[d.full_name,d.last_name].join(" ");
      return (filter==="all"||r.status===filter)&&(!q||name.toLowerCase().includes(q)||String(d.email||"").toLowerCase().includes(q)||String(d.phone||"").toLowerCase().includes(q));
    });
    $("#requests-list").innerHTML=rows.map(r=>{
      const d=r.submitted_data||{},name=[d.full_name,d.last_name].filter(Boolean).join(" ")||"Solicitud";
      return `<article class="request-card"><div class="person-avatar">${esc(initials(name))}</div><div class="person-main"><strong>${esc(name)}</strong><small>${esc(d.email||d.phone||"Sin correo")} · ${esc(r.courses?.name||courseName(r.course_id))} · ${new Date(r.submitted_at).toLocaleDateString("es-ES")}</small></div><span class="meta-tag">${esc(labelStatus(r.status))}</span><div class="request-actions"><button class="small-btn" data-request="${r.id}">Ver solicitud</button>${["received","under_review"].includes(r.status)?`<button class="small-btn primary-mini" data-approve="${r.id}">Aprobar y crear cuenta</button>`: ""}</div></article>`;
    }).join("")||'<div class="empty-state">No hay solicitudes para mostrar.</div>';
    $("#pending-count").textContent=state.requests.filter(x=>["received","under_review"].includes(x.status)).length;
    $("#stat-pending").textContent=state.requests.filter(x=>["received","under_review"].includes(x.status)).length;
  }
  function renderStudents(){
    const q=($("#student-search")?.value||"").toLowerCase(),course=$("#student-course-filter")?.value||"all",status=$("#student-status-filter")?.value||"all";
    const rows=state.students.filter(s=>{
      const enrolled=state.enrollments.filter(e=>e.student_id===s.id);
      return (!q||s.full_name.toLowerCase().includes(q)||String(s.username||"").toLowerCase().includes(q))&&(status==="all"||s.account_status===status)&&(course==="all"||enrolled.some(e=>e.course_id===course));
    });
    $("#students-list").innerHTML=rows.length?`<table class="data-table"><thead><tr><th>ESTUDIANTE</th><th>USUARIO</th><th>CONTACTO</th><th>CURSOS</th><th>ESTADO</th><th></th></tr></thead><tbody>${rows.map(s=>{const es=state.enrollments.filter(e=>e.student_id===s.id);return `<tr><td><strong>${esc(s.full_name)}</strong></td><td><strong>${esc(s.username||"Sin usuario")}</strong></td><td>${esc(s.phone||"—")}<small>${esc([s.province,s.country].filter(Boolean).join(" · "))}</small><small>${esc(s.address||"")}</small></td><td>${es.map(e=>esc(courseName(e.course_id))).join("<br>")||"—"}</td><td><span class="meta-tag">${esc(labelStatus(s.account_status))}</span></td><td><button class="small-btn" data-edit-student="${s.id}">Editar</button></td></tr>`}).join("")}</tbody></table>`:'<div class="empty-state">No hay estudiantes que coincidan con la búsqueda.</div>';
  }
  function renderStaff(){
    $("#staff-list").innerHTML=state.staff.map(s=>`<article class="staff-card"><div class="person-avatar">${esc(initials(s.full_name))}</div><div class="person-main"><strong>${esc(s.full_name)}</strong><small>${esc(s.email)}</small></div><span class="meta-tag">${s.role==="profesor"?"Profesor":s.direction_title==="director_academico"?"Director Académico":s.direction_title==="asesor_metodologico"?"Asesor Metodológico":"Dirección"}</span><span class="meta-tag">${esc(labelStatus(s.account_status))}</span></article>`).join("")||'<div class="empty-state">Aún no hay profesores ni otros cargos de Dirección.</div>';
  }
  function renderCourses(){
    $("#courses-list").innerHTML=state.courses.map(c=>{const count=state.enrollments.filter(e=>e.course_id===c.id&&e.status==="active").length;const teachers=state.courseTeachers.filter(x=>x.course_id===c.id).map(x=>state.staff.find(s=>s.id===x.teacher_id)?.full_name).filter(Boolean);return `<article class="course-card"><div class="course-symbol">${c.language==="he"?"א":"Α"}</div><div><h3>${esc(c.name)}</h3><p>${count} matrículas activas</p><small>${esc(teachers.join(", ")||"Sin docentes asignados")}</small></div><span class="status-pill">${esc(labelStatus(c.status))}</span></article>`}).join("")||'<div class="empty-state">No hay cursos creados en la base de datos.</div>';
  }
  function populateCourseFilters(){
    const opts=state.courses.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("");
    $("#student-course-filter").innerHTML='<option value="all">Todos los cursos</option>'+opts;
    $("#staff-course-options").innerHTML=state.courses.map(c=>`<label class="check-option"><input type="checkbox" value="${c.id}"> ${esc(c.name)}</label>`).join("");
  }
  function openView(view){
    document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));
    $("#view-"+view).classList.remove("hidden");
    document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
    $("#page-title").textContent=({overview:"Resumen institucional",requests:"Inscripciones",students:"Estudiantes",courses:"Cursos",forms:"Formularios",staff:"Equipo y Dirección",account:"Mi cuenta"})[view];
    if(view==="forms") loadSelectedForm().catch(e=>notify("No se pudo cargar el editor de formularios: "+e.message,true));
  }

  function renderFormCourseOptions(){
    const select=$("#form-course-select");if(!select)return;
    const available=state.forms.map(f=>({form:f,course:state.courses.find(c=>c.id===f.course_id)})).filter(x=>x.course);
    select.innerHTML=available.map(x=>'<option value="'+x.course.id+'">'+esc(x.course.name)+'</option>').join("");
    const preferred=$("#admin-course-switch")?.value||localStorage.getItem("vps-admin-course");
    if(preferred&&available.some(x=>x.course.id===preferred))select.value=preferred;
    $("#forms-total-count").textContent=String(available.length);
    $("#form-course-cards").innerHTML=available.map(x=>'<button type="button" class="form-course-choice" data-select-form="'+x.course.id+'"><span class="form-course-symbol">'+(x.course.language==="he"?"א":"Α")+'</span><span class="form-course-choice-copy"><strong>'+esc(x.course.name)+'</strong><small>'+(x.form.is_open?"Recibiendo solicitudes":"Inscripciones cerradas")+'</small></span><span class="form-course-arrow">→</span></button>').join("")||'<div class="empty-state">No hay formularios configurados.</div>';
    if(!available.length) $("#form-editor-status").textContent="No hay formularios configurados.";
  }
  async function loadSelectedForm(){
    const courseId=$("#form-course-select").value || state.forms[0]?.course_id;
    const form=state.forms.find(f=>f.course_id===courseId);
    if(!form){$("#form-fields-list").innerHTML='<div class="empty-state">No existe un formulario para este curso.</div>';return;}
    state.activeForm=form;
    $("#form-course-select").value=courseId;
    $("#form-course-title").textContent=courseName(courseId);
    $("#form-state-badge").textContent=form.is_open?"INSCRIPCIONES ABIERTAS":"INSCRIPCIONES CERRADAS";$("#form-state-badge").className="forms-state "+(form.is_open?"is-open":"is-closed");
    document.querySelectorAll("[data-select-form]").forEach(b=>b.classList.toggle("selected",b.dataset.selectForm===courseId));
    $("#form-title").value=form.title||"";
    $("#form-intro").value=form.intro||"";
    $("#form-confirmation").value=form.confirmation_message||"";
    $("#form-open").checked=!!form.is_open;
    $("#form-editor-status").textContent="Cargando preguntas…";
    const {data,error}=await supa().from("registration_form_fields").select("*").eq("form_id",form.id).order("sort_order");
    if(error)throw error;
    state.formFields=data||[];
    renderFormFields();
    $("#form-editor-status").textContent=state.formFields.length+" preguntas";
    $("#new-field-order").value=String((state.formFields.reduce((n,f)=>Math.max(n,Number(f.sort_order)||0),0))+1);
  }
  function renderFormFields(){
    $("#form-fields-count").textContent=state.formFields.length+" preguntas";
    $("#form-fields-list").innerHTML=state.formFields.map((f,i)=>{
      const typeNames={text:"Respuesta breve",email:"Correo electrónico",tel:"Teléfono",url:"Sitio web",number:"Número",textarea:"Respuesta extensa",select:"Lista de opciones"};
      const options=Array.isArray(f.options)?f.options.join(", "):"";
      return `<details class="form-field-card" data-form-field="${f.id}">
        <summary class="form-field-summary"><span class="field-order">${String(i+1).padStart(2,"0")}</span><span class="field-summary-copy"><strong>${esc(f.label)}</strong><small>${esc(f.field_key)} · ${typeNames[f.field_type]||esc(f.field_type)}</small></span><span class="field-flags">${f.is_required?'<em class="field-required">Obligatoria</em>':'<em>Opcional</em>'}${f.is_active?'<em class="field-visible">Visible</em>':'<em class="field-hidden">Oculta</em>'}</span><span class="field-edit-label">Editar <b>⌄</b></span></summary>
        <div class="field-edit-body">
          <div class="forms-settings-grid">
            <label class="forms-full">Texto de la pregunta<input data-k="label" value="${esc(f.label)}" maxlength="180"></label>
            <label>Identificador interno<input data-k="field_key" value="${esc(f.field_key)}" pattern="[a-z][a-z0-9_]*"></label>
            <label>Tipo de respuesta<select data-k="field_type">${["text","email","tel","url","number","textarea","select"].map(t=>'<option value="'+t+'" '+(f.field_type===t?"selected":"")+'>'+typeNames[t]+'</option>').join("")}</select></label>
            <label class="forms-full">Opciones (separadas por coma)<input data-k="options" value="${esc(options)}" placeholder="Opción 1, Opción 2"><small>Se utilizan cuando el tipo de respuesta es «Lista de opciones».</small></label>
            <label class="forms-full">Texto de ayuda<input data-k="help_text" value="${esc(f.help_text||"")}" maxlength="300"></label>
            <label>Orden de aparición<input data-k="sort_order" type="number" min="1" value="${Number(f.sort_order)||1}"></label>
            <div class="field-switches"><label class="forms-check"><input data-k="is_required" type="checkbox" ${f.is_required?"checked":""}> Respuesta obligatoria</label><label class="forms-check"><input data-k="is_active" type="checkbox" ${f.is_active?"checked":""}> Mostrar en el formulario público</label></div>
          </div>
          <div class="field-edit-actions"><span>Los cambios no modifican las solicitudes recibidas anteriormente.</span><div><button class="small-btn danger" type="button" data-delete-field="${f.id}">Eliminar pregunta</button><button class="primary" type="button" data-save-field="${f.id}">Guardar cambios</button></div></div>
        </div>
      </details>`;
    }).join("")||'<div class="empty-state">Este formulario aún no tiene preguntas. Puedes añadir la primera con el botón inferior.</div>';
  }
  async function saveFormSettings(){
    if(!state.activeForm)return;
    const patch={title:$("#form-title").value.trim(),intro:$("#form-intro").value.trim(),confirmation_message:$("#form-confirmation").value.trim(),is_open:$("#form-open").checked,updated_at:new Date().toISOString()};
    if(!patch.title){$("#form-editor-status").textContent="El título no puede quedar vacío.";return;}
    const {error}=await supa().from("registration_forms").update(patch).eq("id",state.activeForm.id);
    if(error)throw error;
    state.activeForm={...state.activeForm,...patch};state.forms=state.forms.map(f=>f.id===state.activeForm.id?state.activeForm:f);
    $("#form-editor-status").textContent="Cambios guardados correctamente.";
    $("#form-state-badge").textContent=patch.is_open?"INSCRIPCIONES ABIERTAS":"INSCRIPCIONES CERRADAS";$("#form-state-badge").className="forms-state "+(patch.is_open?"is-open":"is-closed");
    const activeCard=document.querySelector('[data-select-form="'+state.activeForm.course_id+'"]');if(activeCard){activeCard.querySelector("small").textContent=patch.is_open?"Recibiendo solicitudes":"Inscripciones cerradas";}
  }
  async function saveFormField(id){
    const card=document.querySelector('[data-form-field="'+id+'"]');if(!card)return;
    const read=k=>card.querySelector('[data-k="'+k+'"]');
    const key=read("field_key").value.trim(),type=read("field_type").value,options=read("options").value.split(",").map(x=>x.trim()).filter(Boolean);
    if(!/^[a-z][a-z0-9_]*$/.test(key)){notify("El identificador debe usar minúsculas, números y guion bajo.",true);return;}
    if(type==="select"&&!options.length){notify("Añade opciones para la pregunta de selección.",true);return;}
    const patch={field_key:key,label:read("label").value.trim(),field_type:type,options:type==="select"?options:[],help_text:read("help_text").value.trim(),sort_order:Number(read("sort_order").value),is_required:read("is_required").checked,is_active:read("is_active").checked};
    if(!patch.label||!Number.isInteger(patch.sort_order)||patch.sort_order<1){notify("Revisa el texto y el orden de la pregunta.",true);return;}
    const {error}=await supa().from("registration_form_fields").update(patch).eq("id",id);
    if(error)throw error;
    state.formFields=state.formFields.map(f=>f.id===id?{...f,...patch}:f).sort((a,b)=>a.sort_order-b.sort_order);renderFormFields();notify("Pregunta guardada.");
  }
  async function deleteFormField(id){
    if(!confirm("¿Eliminar esta pregunta? Las respuestas ya recibidas se conservan en las solicitudes."))return;
    const {error}=await supa().from("registration_form_fields").delete().eq("id",id);
    if(error)throw error;
    state.formFields=state.formFields.filter(f=>f.id!==id);renderFormFields();notify("Pregunta eliminada.");
  }
  async function addFormField(){
    if(!state.activeForm)throw new Error("Selecciona un curso.");
    const key=$("#new-field-key").value.trim(),label=$("#new-field-label").value.trim(),type=$("#new-field-type").value,options=$("#new-field-options").value.split(",").map(x=>x.trim()).filter(Boolean);
    if(!/^[a-z][a-z0-9_]*$/.test(key)||!label){notify("Completa un identificador válido y el texto de la pregunta.",true);return;}
    if(state.formFields.some(f=>f.field_key===key)){notify("Ya existe una pregunta con ese identificador.",true);return;}
    if(type==="select"&&!options.length){notify("Añade las opciones de selección.",true);return;}
    const row={form_id:state.activeForm.id,field_key:key,label,field_type:type,options:type==="select"?options:[],help_text:$("#new-field-help").value.trim(),sort_order:Number($("#new-field-order").value)||state.formFields.length+1,is_required:$("#new-field-required").checked,is_active:true};
    const {data,error}=await supa().from("registration_form_fields").insert(row).select("*").single();
    if(error)throw error;
    state.formFields.push(data);state.formFields.sort((a,b)=>a.sort_order-b.sort_order);renderFormFields();
    $("#new-field-key").value="";$("#new-field-label").value="";$("#new-field-options").value="";$("#new-field-help").value="";$("#new-field-required").checked=false;$("#new-field-order").value=String(state.formFields.length+1);
    $("#form-editor-status").textContent=state.formFields.length+" preguntas";notify("Pregunta añadida al formulario.");
  }

  function openRequest(id){
    const r=state.requests.find(x=>x.id===id);if(!r)return;state.currentRequest=r;
    const d=r.submitted_data||{};$("#detail-title").textContent=[d.full_name,d.last_name].filter(Boolean).join(" ")||r.email;
    const labels={full_name:"Nombre",last_name:"Apellidos",email:"Correo de contacto",phone:"Teléfono",province:"Provincia / estado",country:"País de residencia",address:"Dirección",role_description:"Rol",prior_study:"Estudios previos",prior_study_ministry:"Institución anterior",denomination:"Denominación",church:"Iglesia",pastor:"Pastor",discovery:"Cómo conoció el curso",motivation:"Motivación",commitment:"Compromiso",greek1_status:"Estado de Griego I",greek1_institution:"Institución donde cursó Griego I",greek1_grade:"Calificación de Griego I",greek2_status:"Estado de Griego II",greek2_institution:"Institución donde cursó Griego II",greek2_grade:"Calificación de Griego II",greek_reading:"Nivel actual de lectura del griego",na28_experience:"Experiencia con NA28 / UBS5",wallace_experience:"Experiencia con la gramática de Wallace",exegesis_experience:"Experiencia previa en exégesis",friday_availability:"Disponibilidad para audiollamada",sunday_availability:"Disponibilidad para entrega dominical",weekly_commitment:"Compromiso de 16 semanas",other_information:"Información adicional",honesty:"Confirmación de veracidad",identity_number:"Número de carnet de identidad",weekly_time:"Tiempo semanal disponible",study_commitment:"Compromiso de estudio constante",exam_commitment:"Compromiso con los exámenes",device_access:"Acceso a dispositivo e internet",study_schedule:"Disponibilidad horaria",learning_goal:"Objetivo de aprendizaje"};
    $("#detail-content").innerHTML=Object.entries(d).map(([k,v])=>`<div class="detail-field ${["address","motivation","exegesis_experience","other_information"].includes(k)?"wide":""}"><small>${esc(labels[k]||k)}</small><strong>${esc(Array.isArray(v)?v.join(", "):v||"—")}</strong></div>`).join("")+`<div class="detail-field"><small>Curso</small><strong>${esc(r.courses?.name||courseName(r.course_id))}</strong></div><div class="detail-field"><small>Estado</small><strong>${esc(labelStatus(r.status))}</strong></div>`;
    $("#detail-actions").innerHTML=["received","under_review"].includes(r.status)?`<button class="small-btn danger" id="reject-request">Rechazar</button><button class="small-btn" id="review-request">Marcar en revisión</button><button class="primary" id="approve-request">Aprobar y crear cuenta</button>`:"";
    $("#detail-dialog").showModal();
    $("#reject-request")?.addEventListener("click",()=>setRequestStatus(id,"rejected"));
    $("#review-request")?.addEventListener("click",()=>setRequestStatus(id,"under_review"));
    $("#approve-request")?.addEventListener("click",()=>approveRequest(id));
  }
  async function setRequestStatus(id,status){try{await callAdmin("set_registration_status",{submission_id:id,status});$("#detail-dialog").close();notify("Estado de la solicitud actualizado.");await loadAll()}catch(e){notify(e.message,true)}}
  async function approveRequest(id){const request=state.requests.find(x=>x.id===id);if(request?.courses?.slug==="griego-iii"&&!confirm("Antes de aprobar Griego III, confirma que has revisado y validado la aprobación de Griego I y Griego II, así como las instituciones y calificaciones declaradas."))return;
    if(!confirm("¿Aprobar esta solicitud, crear el expediente y activar la matrícula?"))return;
    try{const result=await callAdmin("approve_registration",{submission_id:id});$("#detail-dialog").close();$("#access-username").value=result.username||"";$("#access-password").value=result.initial_password||"";$("#access-dialog").showModal();notify("Matrícula aprobada y cuenta creada.");await loadAll()}catch(e){notify(e.message,true)}
  }
  function editStudent(id){const s=state.students.find(x=>x.id===id);if(!s)return;const identity=state.identityRecords.find(x=>x.student_id===id);$("#edit-identity-number").value=identity?.identity_number||"";$("#edit-identity-country").value=identity?.country||s.country||"";$("#edit-id").value=s.id;$("#edit-name").value=s.full_name||"";$("#edit-username").value=s.username||"";$("#edit-phone").value=s.phone||"";$("#edit-province").value=s.province||"";$("#edit-country").value=s.country||"";$("#edit-address").value=s.address||"";$("#edit-status").value=s.account_status||"active";$("#edit-message").innerHTML='<button type="button" class="small-btn" id="reset-student-password">Generar nueva contraseña</button>';$("#edit-dialog").showModal();$("#reset-student-password").addEventListener("click",async()=>{if(!confirm("¿Generar una contraseña nueva? La anterior dejará de funcionar."))return;try{const c=await callAdmin("reset_student_password",{student_id:s.id});$("#edit-dialog").close();$("#access-username").value=c.username||s.username||"";$("#access-password").value=c.initial_password||"";$("#access-dialog").showModal()}catch(e){$("#edit-message").textContent=e.message}})}
  async function saveStudent(e){e.preventDefault();const id=$("#edit-id").value;try{const s=state.students.find(x=>x.id===id);await callAdmin("update_student",{student_id:id,full_name:$("#edit-name").value.trim(),phone:$("#edit-phone").value.trim(),province:$("#edit-province").value.trim(),country:$("#edit-country").value.trim(),address:$("#edit-address").value.trim(),account_status:$("#edit-status").value});const identityNumber=$("#edit-identity-number").value.trim().toUpperCase();if(identityNumber){await callAdmin("update_student_identity",{student_id:id,identity_number:identityNumber,country:$("#edit-identity-country").value.trim()});}const newUsername=$("#edit-username").value.trim().toLowerCase();if(newUsername!==s.username){await callAdmin("change_student_username",{student_id:id,username:newUsername});}$("#edit-dialog").close();notify("Expediente y credenciales actualizados.");await loadAll()}catch(err){$("#edit-message").textContent=err.message}}
  async function createStaff(e){e.preventDefault();const role=$("#staff-role").value;const courses=[...document.querySelectorAll("#staff-course-options input:checked")].map(x=>x.value);$("#staff-message").textContent="Creando cuenta…";
    try{const result=await callAdmin("create_staff_account",{full_name:$("#staff-name").value.trim(),email:$("#staff-email").value.trim(),role,direction_title:role==="direccion"?$("#staff-direction").value:null,course_ids:role==="profesor"?courses:[],redirect_to:location.origin+location.pathname.replace("admin.html","")});$("#staff-dialog").close();$("#access-username").value=result.username||"";$("#access-password").value=result.initial_password||"";$("#access-dialog").showModal();$("#staff-form").reset();await loadAll()}catch(err){$("#staff-message").textContent=err.message}
  }
  $("#login-form").addEventListener("submit",async e=>{
    e.preventDefault();
    $("#login-message").textContent="Verificando acceso…";
    const {data,error}=await supa().functions.invoke("login-by-username",{
      body:{username:$("#login-email").value.trim().toLowerCase(),password:$("#login-password").value}
    });
    if(error||data?.error||!data?.session){
      $("#login-message").textContent=data?.error||"No se pudo iniciar sesión. Comprueba tu usuario y contraseña.";
      return;
    }
    const {error:sessionError}=await supa().auth.setSession({
      access_token:data.session.access_token,refresh_token:data.session.refresh_token
    });
    if(sessionError){$("#login-message").textContent="No se pudo establecer la sesión segura: "+sessionError.message;return;}
    try{await verifyAndLoad();}
    catch(err){$("#login-message").textContent="Sesión iniciada, pero hubo un problema al cargar el panel: "+err.message;}
  });
  $("#logout-button").addEventListener("click",async()=>{await supa().auth.signOut();showLogin()});
  $("#refresh-button").addEventListener("click",()=>loadAll().then(()=>notify("Datos actualizados.")).catch(e=>notify(e.message,true)));
  $("#main-nav").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)openView(b.dataset.view)});
  const globalCourse=$("#admin-course-switch");
  if(globalCourse){
    const savedCourse=localStorage.getItem("vps-admin-course");
    if(savedCourse&&Array.from(globalCourse.options).some(o=>o.value===savedCourse))globalCourse.value=savedCourse;
    globalCourse.addEventListener("change",()=>{
      localStorage.setItem("vps-admin-course",globalCourse.value);
      const formSelect=$("#form-course-select");
      if(formSelect&&Array.from(formSelect.options).some(o=>o.value===globalCourse.value)){
        formSelect.value=globalCourse.value;
        if(!$("#view-forms").classList.contains("hidden"))loadSelectedForm().catch(e=>notify(e.message,true));
      }
    });
  }
  $("#form-course-select")?.addEventListener("change",()=>{
    const global=$("#admin-course-switch");
    if(global&&Array.from(global.options).some(o=>o.value===$("#form-course-select").value)){
      global.value=$("#form-course-select").value;localStorage.setItem("vps-admin-course",global.value);
    }
    loadSelectedForm().catch(e=>notify(e.message,true));
  });
  $("#form-course-cards")?.addEventListener("click",e=>{const b=e.target.closest("[data-select-form]");if(!b)return;$("#form-course-select").value=b.dataset.selectForm;loadSelectedForm().catch(err=>notify(err.message,true));});
  $("#save-form-settings")?.addEventListener("click",()=>saveFormSettings().catch(e=>notify(e.message,true)));
  $("#add-form-field")?.addEventListener("click",()=>addFormField().catch(e=>notify(e.message,true)));
  $("#form-fields-list")?.addEventListener("click",e=>{
    const save=e.target.closest("[data-save-field]"),del=e.target.closest("[data-delete-field]");
    if(save)saveFormField(save.dataset.saveField).catch(err=>notify(err.message,true));
    if(del)deleteFormField(del.dataset.deleteField).catch(err=>notify(err.message,true));
  });
  $("#requests-list").addEventListener("click",e=>{const v=e.target.closest("[data-request]"),a=e.target.closest("[data-approve]");if(v)openRequest(v.dataset.request);if(a)approveRequest(a.dataset.approve)});
  $("#students-list").addEventListener("click",e=>{const b=e.target.closest("[data-edit-student]");if(b)editStudent(b.dataset.editStudent)});
  $("#request-search").addEventListener("input",renderRequests);$("#request-filter").addEventListener("change",renderRequests);
  $("#student-search").addEventListener("input",renderStudents);$("#student-course-filter").addEventListener("change",renderStudents);$("#student-status-filter").addEventListener("change",renderStudents);
  $("#edit-form").addEventListener("submit",saveStudent);$("#staff-form").addEventListener("submit",createStaff);
  $("#change-password-form")?.addEventListener("submit",async e=>{e.preventDefault();const p=$("#new-admin-password").value,c=$("#confirm-admin-password").value,msg=$("#password-change-message");if(p.length<10||p!==c){msg.textContent=p!==c?"Las contraseñas no coinciden.":"Usa al menos 10 caracteres.";return}msg.textContent="Actualizando…";const {error}=await supa().auth.updateUser({password:p});if(error){msg.textContent=error.message;return}e.currentTarget.reset();msg.textContent="Contraseña actualizada correctamente.";});
  $("#open-create-staff").addEventListener("click",()=>{$("#staff-message").textContent="";$("#staff-dialog").showModal()});
  $("#staff-role").addEventListener("change",()=>{const dir=$("#staff-role").value==="direccion";$("#direction-field").classList.toggle("hidden",!dir);$("#course-fields").classList.toggle("hidden",dir)});
  document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.close).close()));
  document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{const input=$("#"+b.dataset.copy);try{await navigator.clipboard.writeText(input.value);b.textContent="Copiado";setTimeout(()=>b.textContent="Copiar",1800)}catch(e){input.select();document.execCommand("copy")}}));
  start().catch(async e=>{
    console.error(e);
    try{
      const {data:{session}}=await supa().auth.getSession();
      if(session){showApp();notify("Sesión conservada. Error al iniciar el panel: "+e.message,true);return;}
    }catch(_){}
    showLogin();
    $("#login-message").textContent="No se pudo conectar con la plataforma. "+e.message;
  });
})();