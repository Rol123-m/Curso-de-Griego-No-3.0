(() => {
  "use strict";
  const $=s=>document.querySelector(s), esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const DEFAULT_COURSE="41fd36e7-54c9-45b4-b75c-764199fc309c";
  const courseId=()=>$("#admin-course-switch")?.value||DEFAULT_COURSE;
  const courseLabel=()=>courseId()==="08991c19-1ae5-4189-aab1-403c046df2ff"?"Hebreo Bíblico":courseId()==="5a9f7c31-8d42-4b67-9e11-2027a11e0003"?"Griego III":"Griego Koiné";
  const st={exams:[],active:null,questions:[],editingQuestion:null,activeTab:"settings"};
  const db=()=>window.vpsSupabase;
  const say=(m,bad=false)=>{const x=$("#exam-save-status");x.textContent=m;x.style.color=bad?"#a34c45":"#397653";};
  const fail=e=>{console.error(e);say(e.message||"No se pudo completar la operación.",true);};
  async function load(){
    const {data,error}=await db().from("exams").select("id,course_id,title,description,is_published,allow_retake,time_limit_minutes,passing_score,sort_order,lesson_id,available_from,available_until").eq("course_id",courseId()).order("sort_order").order("created_at");
    if(error)throw error;
    st.exams=(data||[]).filter(x=>/^Examen\s/i.test(x.title)||x.title==="Alfabeto.");
    render();
  }
  function render(){
    const q=($("#exam-search")?.value||"").toLocaleLowerCase("es"),filter=$("#exam-status-filter")?.value||"all";
    const rows=st.exams.filter(x=>(filter==="all"||(filter==="published"?x.is_published:!x.is_published))&&(!q||x.title.toLocaleLowerCase("es").includes(q)));
    const pub=st.exams.filter(x=>x.is_published).length;
    $("#exam-summary").innerHTML='<span><strong>'+st.exams.length+'</strong> evaluaciones</span><span><strong>'+pub+'</strong> publicadas</span><span><strong>'+ (st.exams.length-pub)+'</strong> borradores</span>';
    $("#exams-list").innerHTML=rows.map((x,i)=>'<article class="exam-row"><div class="exam-number">'+String(x.sort_order||i+1).padStart(2,"0")+'</div><div class="exam-row-main"><strong>'+esc(x.title)+'</strong><small>'+ (x.time_limit_minutes?esc(x.time_limit_minutes)+' min':'Sin límite de tiempo')+' · '+(x.allow_retake?'Reintentos permitidos':'Un solo intento')+' · '+(x.passing_score==null?'Sin nota mínima':esc(x.passing_score)+'% mínimo')+'</small></div><span class="exam-pill '+(x.is_published?'published':'draft')+'">'+(x.is_published?'Publicado':'Borrador')+'</span><div class="exam-row-actions"><button class="small-btn" data-exam-preview="'+x.id+'">Vista previa</button><button class="small-btn" data-exam-edit="'+x.id+'">Editar</button></div></article>').join("")||'<div class="empty-state">No hay exámenes que coincidan con la búsqueda.</div>';
  }
  function switchTab(tab){
    st.activeTab=tab;
    document.querySelectorAll("[data-exam-tab]").forEach(b=>b.classList.toggle("active",b.dataset.examTab===tab));
    ["settings","questions","preview"].forEach(t=>$("#exam-tab-"+t).classList.toggle("hidden",t!==tab));
    if(tab==="preview")renderPreview();
  }
  async function openExam(id=null,preview=false){
    st.active= id?st.exams.find(x=>x.id===id):null;
    st.questions=[];
    $("#exam-dialog-title").textContent=st.active?"Editar evaluación":"Crear evaluación";
    $("#exam-title").value=st.active?.title||"";
    $("#exam-description").value=st.active?.description||"";
    $("#exam-time").value=st.active?.time_limit_minutes?([5,10,15,20,30,45,60,90,120].includes(Number(st.active.time_limit_minutes))?String(st.active.time_limit_minutes):"custom"):"";
    $("#exam-custom-time").value=st.active?.time_limit_minutes||"";
    $("#exam-custom-time-wrap").classList.toggle("hidden",$("#exam-time").value!=="custom");
    $("#exam-passing").value=st.active?.passing_score??"";
    $("#exam-order").value=st.active?.sort_order||st.exams.length+1;
    $("#exam-retake").checked=!!st.active?.allow_retake;
    $("#exam-published").checked=!!st.active?.is_published;
    if(st.active){
      const {data,error}=await db().from("exam_questions").select("id,question_type,prompt,options,answer_key,points,sort_order,metadata").eq("exam_id",st.active.id).order("sort_order");
      if(error)throw error;st.questions=data||[];
    }
    renderQuestions();$("#exam-q-count").textContent="("+st.questions.length+")";
    $("#exam-dialog").showModal();switchTab(preview?"preview":"settings");say(st.active?"Evaluación cargada.":"Completa los datos y guarda para empezar a añadir preguntas.");
  }
  function renderQuestions(){
    $("#exam-q-count").textContent="("+st.questions.length+")";
    $("#exam-question-list").innerHTML=st.questions.map((q,i)=>'<article class="exam-question-item"><span class="qnum">'+String(i+1).padStart(2,"0")+'</span><div class="qcopy"><strong>'+esc(q.prompt)+'</strong><small>'+((q.options||[]).length)+' opciones · '+esc(q.points)+' punto(s)</small></div><button type="button" data-q-edit="'+q.id+'">Editar</button><button type="button" data-q-up="'+q.id+'" '+(i===0?'disabled':'')+'>↑</button><button type="button" data-q-down="'+q.id+'" '+(i===st.questions.length-1?'disabled':'')+'>↓</button><button type="button" data-q-del="'+q.id+'">Eliminar</button></article>').join("")||'<div class="exam-empty">Todavía no hay preguntas. Añade la primera para construir tu evaluación.</div>';
  }
  function renderPreview(){
    const title=$("#exam-title").value.trim()||"Título del examen";
    const desc=$("#exam-description").value.trim()||"Instrucciones de la evaluación.";
    $("#exam-preview").innerHTML='<div class="preview-intro"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p><p style="margin-top:8px">'+( $("#exam-time").value?esc($("#exam-time").value==="custom"?$("#exam-custom-time").value:$("#exam-time").value)+' minutos':'Sin límite de tiempo')+' · '+st.questions.length+' preguntas</p></div>'+st.questions.map((q,i)=>'<article class="preview-q"><strong>'+ (i+1)+'. '+esc(q.prompt)+'</strong>'+((q.options||[]).map((o,j)=>'<label><input type="radio" name="preview-'+i+'" disabled> '+esc(o)+'</label>').join(""))+'</article>').join("")||'<div class="exam-empty">Añade preguntas para ver aquí la evaluación tal como la verá el estudiante.</div>';
  }
  function questionDialog(id=null){
    if(!st.active){say("Primero guarda el examen para poder añadir preguntas.",true);return;}
    st.editingQuestion=id?st.questions.find(q=>q.id===id):null;
    const q=st.editingQuestion,opts=q?.options||["","","",""],correct=opts.findIndex(o=>o===((q?.answer_key||{}).correct));
    $("#question-dialog-title").textContent=q?"Editar pregunta":"Añadir pregunta";
    $("#question-prompt").value=q?.prompt||"";
    $("#question-points").value=q?.points||1;
    $("#question-options").innerHTML=[0,1,2,3].map(i=>'<label class="question-option"><input type="radio" name="correct-option" value="'+i+'" '+(i===(correct<0?0:correct)?'checked':'')+'><input type="text" id="q-option-'+i+'" maxlength="500" placeholder="Opción '+(i+1)+'" value="'+esc(opts[i]||"")+'" required></label>').join("");
    $("#question-error").textContent="";$("#question-dialog").showModal();
  }
  async function saveQuestion(e){
    e.preventDefault();
    const prompt=$("#question-prompt").value.trim(),options=[0,1,2,3].map(i=>$("#q-option-"+i).value.trim()),correct=Number(document.querySelector('input[name="correct-option"]:checked')?.value);
    if(!prompt||options.some(x=>!x)||new Set(options).size!==4){$("#question-error").textContent="Escribe el enunciado y cuatro opciones diferentes.";return;}
    const points=Number($("#question-points").value);
    if(!Number.isFinite(points)||points<=0){$("#question-error").textContent="Los puntos deben ser mayores que cero.";return;}
    const payload={prompt,options,answer_key:{correct:options[correct]},points,question_type:"multiple_choice"};
    try{
      if(st.editingQuestion){
        const {data,error}=await db().from("exam_questions").update(payload).eq("id",st.editingQuestion.id).select().single();if(error)throw error;
        st.questions=st.questions.map(x=>x.id===data.id?data:x);
      }else{
        const {data,error}=await db().from("exam_questions").insert({...payload,exam_id:st.active.id,sort_order:st.questions.length+1,metadata:{}}).select().single();if(error)throw error;st.questions.push(data);
      }
      $("#question-dialog").close();renderQuestions();renderPreview();say("Pregunta guardada.");
    }catch(err){$("#question-error").textContent=err.message;}
  }
  async function saveExam(){
    const title=$("#exam-title").value.trim(),time=$("#exam-time").value==="custom"?Number($("#exam-custom-time").value):Number($("#exam-time").value)||null;
    if(!title){say("Escribe un título para el examen.",true);switchTab("settings");$("#exam-title").focus();return;}
    if($("#exam-time").value==="custom"&&(!Number.isInteger(time)||time<1||time>600)){say("El tiempo debe estar entre 1 y 600 minutos.",true);return;}
    if($("#exam-published").checked&&st.questions.length===0){say("No puedes publicar un examen sin preguntas.",true);switchTab("questions");return;}
    const payload={title,description:$("#exam-description").value.trim(),time_limit_minutes:time,passing_score:$("#exam-passing").value===""?null:Number($("#exam-passing").value),allow_retake:$("#exam-retake").checked,is_published:$("#exam-published").checked,sort_order:Math.max(1,Number($("#exam-order").value)||1),updated_at:new Date().toISOString()};
    if(payload.passing_score!==null&&(payload.passing_score<0||payload.passing_score>100)){say("La calificación mínima debe estar entre 0 y 100.",true);return;}
    say("Guardando…");
    try{
      if(st.active){
        const {data,error}=await db().from("exams").update(payload).eq("id",st.active.id).select().single();if(error)throw error;st.active=data;
      }else{
        const {data,error}=await db().from("exams").insert({...payload,course_id:courseId(),lesson_id:null}).select().single();if(error)throw error;st.active=data;st.exams.push(data);$("#exam-dialog-title").textContent="Editar evaluación";
      }
      await load();st.active=st.exams.find(x=>x.id===st.active.id)||st.active;say("Cambios guardados correctamente.");
      if($("#exam-published").checked) say("Examen publicado. Comprueba la vista previa antes de avisar a los estudiantes.");
    }catch(err){fail(err);}
  }
  async function deleteQuestion(id){
    if(!confirm("¿Eliminar esta pregunta? Esta acción no se puede deshacer."))return;
    const {error}=await db().from("exam_questions").delete().eq("id",id);if(error)throw error;
    st.questions=st.questions.filter(x=>x.id!==id);st.questions.forEach((q,i)=>q.sort_order=i+1);
    for(const q of st.questions){const {error:e}=await db().from("exam_questions").update({sort_order:q.sort_order}).eq("id",q.id);if(e)throw e;}
    renderQuestions();renderPreview();say("Pregunta eliminada.");
  }
  async function moveQuestion(id,dir){
    const i=st.questions.findIndex(x=>x.id===id),j=i+dir;if(i<0||j<0||j>=st.questions.length)return;
    [st.questions[i],st.questions[j]]=[st.questions[j],st.questions[i]];
    for(let k=0;k<st.questions.length;k++){st.questions[k].sort_order=k+1;const {error}=await db().from("exam_questions").update({sort_order:k+1}).eq("id",st.questions[k].id);if(error)throw error;}
    renderQuestions();renderPreview();
  }
  function events(){
    $("#main-nav").addEventListener("click",e=>{const b=e.target.closest('[data-view="exams"]');if(b){$("#page-title").textContent="Exámenes de "+courseLabel()+"";load().catch(fail);}});
    $("#admin-course-switch")?.addEventListener("change",()=>{if(!$("#view-exams").classList.contains("hidden")){$("#page-title").textContent="Exámenes de "+courseLabel();$(".exams-hero h2").textContent="Exámenes de "+courseLabel();load().catch(fail);}});
    $("#exam-create").addEventListener("click",()=>openExam().catch(fail));
    $("#exam-search").addEventListener("input",render);$("#exam-status-filter").addEventListener("change",render);
    $("#exams-list").addEventListener("click",e=>{const edit=e.target.closest("[data-exam-edit]"),prev=e.target.closest("[data-exam-preview]");if(edit)openExam(edit.dataset.examEdit).catch(fail);if(prev)openExam(prev.dataset.examPreview,true).catch(fail);});
    document.querySelectorAll("[data-exam-close]").forEach(b=>b.addEventListener("click",()=>$("#exam-dialog").close()));
    document.querySelectorAll("[data-question-close]").forEach(b=>b.addEventListener("click",()=>$("#question-dialog").close()));
    document.querySelectorAll("[data-exam-tab]").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.examTab)));
    $("#exam-time").addEventListener("change",()=>$("#exam-custom-time-wrap").classList.toggle("hidden",$("#exam-time").value!=="custom"));
    $("#exam-add-question").addEventListener("click",()=>{if(!st.active){saveExam().then(()=>{if(st.active)questionDialog();}).catch(fail);}else questionDialog();});
    $("#exam-question-list").addEventListener("click",e=>{const edit=e.target.closest("[data-q-edit]"),del=e.target.closest("[data-q-del]"),up=e.target.closest("[data-q-up]"),down=e.target.closest("[data-q-down]");if(edit)questionDialog(edit.dataset.qEdit);if(del)deleteQuestion(del.dataset.qDel).catch(fail);if(up)moveQuestion(up.dataset.qUp,-1).catch(fail);if(down)moveQuestion(down.dataset.qDown,1).catch(fail);});
    $("#question-form").addEventListener("submit",saveQuestion);
    $("#exam-save").addEventListener("click",saveExam);
    ["exam-title","exam-description","exam-time","exam-custom-time"].forEach(id=>$("#"+id).addEventListener("input",()=>{if(st.activeTab==="preview")renderPreview();}));
  }
  document.addEventListener("DOMContentLoaded",()=>{events();const v=new URLSearchParams(location.search).get("view");if(v==="exams"){setTimeout(()=>{document.querySelector('[data-view="exams"]')?.click();},0);}});
})();