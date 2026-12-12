// app.js - VERSIÓN COMPLETA CON FECHA GLOBAL Y DESBLOQUEO POR CÓDIGO
// Preparación del curso académico 2027

// ================================
// CONFIGURACIÓN GLOBAL DEL CURSO
// ================================
window.CONFIG = {

    TOTAL_SEMANAS: 30,
    DIAS_DESBLOQUEO: 7,
    
    // FECHA DE INICIO GLOBAL PARA TODOS LOS ESTUDIANTES
    // Fecha de inicio a configurar para 2027
    FECHA_INICIO_GLOBAL: "2027-01-01T00:00:00-05:00", 

    // Configuración de grupos
    GRUPOS: {
        ALFA: {
            id: "alfa",
            nombre: "Grupo Alfa (α)",
            profesorTitular: "Rolando Y. Desdín García",
            profesorAsistente: "Raidel Ramón Toranzo",
            facilitadores: ["Leonard Luis Carrera Castillo", "Alexei Sánchez"]
        },
        BETA: {
            id: "beta",
            nombre: "Grupo Beta (β)",
            profesorTitular: "Yordanka Álvarez Pérez",
            profesorAsistente: "Rolando Desdín García",
            facilitadores: ["Daniel Ramírez"]
        },
        GAMMA: {
            id: "gamma",
            nombre: "Grupo Gamma (γ)",
            profesorTitular: "Yurleidy Domínguez Vega",
            asistentes: ["Marcos González", "Mario L. Mondeja Leyva"]
        }
    },

    // ================================================
    // CONFIGURACIÓN DE EXÁMENES POR GRUPO
    // ================================================
    EXAMENES_POR_GRUPO: {
        ALFA: {
            1: "https://forms.gle/1qbXukGfPFFJ8LAY8",
            2: "https://forms.gle/v1A2yX11SwFC6rX88",
            3: "https://docs.google.com/forms/d/e/1FAIpQLSc28ZWsV9bI-pLzNxdL_MRrdap4D5Wvn4Gj8rR_coOmEDVqxA/viewform?usp=sharing&ouid=113497680338048717727",
            4: "https://forms.gle/HQEwHsA93RdK7QU47",
            5: "https://forms.gle/fwYdW4aq8Js3ZzzY6",
            6: "https://forms.gle/UdS4v6H9z4wSR4bX7",
            7: "https://forms.gle/SAsw5QsWkxdL6pDo9",
            8: "https://forms.gle/TcbvQaEUAwTpYrFu8",
            9: "https://forms.gle/bxYg1PCnerC3QE5r8",
            10: "https://forms.gle/MmWjD83B8y6S14Mh6",
            11: "https://forms.gle/1QyFTcs2myoghcXb8",
            12: "https://forms.gle/GfYiaCLBqWeJgSRb7",
            13: "https://forms.gle/jYtS4n5eSKmgWcMA8",
            14: "https://forms.gle/JJfPTugEPc8QzUqv6",
            15: "https://forms.gle/LmmvUYWAt3KJ73Za8",
            16: "https://forms.gle/Zm3t6dU32KbFqx1f6",
            17: "https://forms.gle/Fzv8j2bnMhsG5rUcA",
            18: "https://forms.gle/qhkP4U2gRSkLnzaV8",
            19: "https://forms.gle/FUJySz78g633Yec19",
            20: "https://forms.gle/1bAZVhs99oTMkCyZA",
            21: "https://forms.gle/tuybY36NqY4jfRfA8",
            22: "https://forms.gle/S96rWrc6nee6rCSQ6",
            23: "https://forms.gle/t6u5UX2uZtwnh8K78",
            24: "https://forms.gle/MvuLjVuHxtVx58jR9",
            25: "https://forms.gle/65CDNig8EU2VVUxq6",
            26: "https://forms.gle/NyZ7yC2L7jN36NEt6",
            27: "https://forms.gle/YQ4o5XAtR9eKMn7W8",
            28: "https://forms.gle/Tx6ToQtrbVcz9hE47",
            29: "https://forms.gle/EJEMPLO_ALFA_29",
            30: "https://forms.gle/EJEMPLO_ALFA_30"
        },
        
        BETA: {
            1: "https://forms.gle/ijdg5b22frXGrfKa9",
            2: "https://forms.gle/owx242yd5Qedi6gj7",
            3: "https://docs.google.com/forms/d/e/1FAIpQLSfLTOwPyaKAk73mFGrwXUvJM8-Z0APIM5VODvHGmqJUFRahmQ/viewform?usp=sharing&ouid=113497680338048717727",
            4: "https://forms.gle/aWb5PxeAgfVr1yx26",
            5: "https://forms.gle/hfCj72pQHUZKmQY39",
            6: "https://forms.gle/dExT59gcr8gUa38ZA",
            7: "https://forms.gle/akKepTXFGET71ckm6",
            8: "https://forms.gle/C1iK3JFmdLnoaJcG9",
            9: "https://forms.gle/zYqfzWJM68zrdSNu8",
            10: "https://forms.gle/irWyHbX5SRHVi9rm8",
            11: "https://forms.gle/7p8Bppsas4vXAHFw8",
            12: "https://forms.gle/gEboRE3gnMT36vhk9",
            13: "https://forms.gle/qWw4JzEzYqC7A6aT8",
            14: "https://forms.gle/kJb34w5MSmD99MrR8",
            15: "https://forms.gle/xFWhJLJfUSAGbE5o6",
            16: "https://forms.gle/XS4G56L6qRgakmyj8",
            17: "https://forms.gle/ASeX8oufcjCxbSLfA",
            18: "https://forms.gle/x7Pj9h1w8aKxuxxS7",
            19: "https://forms.gle/FAdAQPPDmMKKHPek8",
            20: "https://forms.gle/sXVtMHzDinBdgbYF6",
            21: "https://forms.gle/vc1J5CbkGYNSxD9ZA",
            22: "https://forms.gle/EiuNy4k119ucJC9u5",
            23: "https://forms.gle/XLNw1bdRvGkCbkEN7",
            24: "https://forms.gle/wsEz75iH3i9fXJaT6",
            25: "https://forms.gle/QjbqoVNnhsGgNKVx5",
            26: "https://forms.gle/fgK9L6Cxy5wsbfqf8",
            27: "https://forms.gle/QJZpy6GDUgAzwo3t5",
            28: "https://forms.gle/Tx6ToQtrbVcz9hE47",
            29: "https://forms.gle/EJEMPLO_BETA_29",
            30: "https://forms.gle/EJEMPLO_BETA_30"
        },
        
        GAMMA: {
            1: "https://forms.gle/GZc8Yh3AN3aXR8DbA",
            2: "https://forms.gle/NPx8cvtMykYdXjYH7",
            3: "https://docs.google.com/forms/d/e/1FAIpQLSdrJmddVWBESK5E1V7_b-yZR1qkoq5IumTtIq8aA8x85HSBnA/viewform?usp=sharing&ouid=113497680338048717727",
            4: "https://forms.gle/me2wfCmcKbPLLbDF9",
            5: "https://forms.gle/2edbVKbTq41LeP4e9",
            6: "https://forms.gle/uZSeyoAwrBsrYo237",
            7: "https://forms.gle/AASBTn2cjqtrCZbT6",
            8: "https://forms.gle/DRj5dJM14xrWhEGd6",
            9: "https://forms.gle/RFjELj9rxnY1pT3z7",
            10: "https://forms.gle/ef3DjvPVkxJdLqSe8",
            11: "https://forms.gle/yTzwXf8WZHpfixM38",
            12: "https://forms.gle/SCNYKQK8LsBRoNkM8",
            13: "https://forms.gle/rAwtzGKHKjEHSrbT6",
            14: "https://forms.gle/r1mQArTkQm3EUS4cA",
            15: "https://forms.gle/fjsgDetgFE5MZLZB6",
            16: "https://forms.gle/cq4qZE86wKiEPiS8A",
            17: "https://forms.gle/iogyUZxrACW3Enem6",
            18: "https://forms.gle/WQV7AbpSuB1r7v1S6",
            19: "https://forms.gle/GutA5kMCyMjHocH67",
            20: "https://forms.gle/4LZnUZopF7LAzGRk9",
            21: "https://forms.gle/xwU449p3a1AMBMY88",
            22: "https://forms.gle/ERsU6aBT3GUF48656",
            23: "https://forms.gle/zuD8nYBFZrkqPZUQ7",
            24: "https://forms.gle/kaWpdJDjEqw9QBJa9",
            25: "https://forms.gle/c9qqjnAXndeEXmG68",
            26: "https://forms.gle/gysgtrGqZ7ajG4ja8",
            27: "https://forms.gle/JQjn3MK9sM5PHvAF9",
            28: "https://forms.gle/Tx6ToQtrbVcz9hE47",
            29: "https://forms.gle/EJEMPLO_GAMMA_29",
            30: "https://forms.gle/EJEMPLO_GAMMA_30"
        }
    }
};

// ================================
// DATOS DE ESTUDIANTES POR GRUPO
// ================================
// El alumnado de ciclos anteriores no se migra a la convocatoria 2027.
// Las matrículas nuevas se administrarán desde la plataforma unificada.
const ESTUDIANTES_POR_GRUPO = {
    ALFA: [],
    BETA: [],
    GAMMA: []
};

// ID de profesores (IDs reservados: 100-199 para profesores)
const PROFESORES = [
    { id: 100, nombre: "Rolando Y. Desdín García", grupos: ["ALFA", "BETA"], rol: "profesor_titular" },
    { id: 101, nombre: "Raidel Ramón Toranzo", grupos: ["ALFA"], rol: "profesor_asistente" },
    { id: 102, nombre: "Leonard Luis Carrera Castillo", grupos: ["ALFA"], rol: "facilitador" },
    { id: 103, nombre: "Alexei Sánchez", grupos: ["ALFA"], rol: "facilitador" },
    { id: 104, nombre: "Yordanka Álvarez Pérez", grupos: ["BETA"], rol: "profesor_titular" },
    { id: 105, nombre: "Daniel Ramírez", grupos: ["BETA"], rol: "facilitador" },
    { id: 106, nombre: "Joel Gutiérrez", grupos: ["GAMMA"], rol: "profesor_titular" },
    { id: 107, nombre: "Yurleidy Domínguez Vega", grupos: ["GAMMA"], rol: "profesor_titular" },
    { id: 108, nombre: "Marcos González", grupos: ["GAMMA"], rol: "asistente" },
    { id: 109, nombre: "Mario L. Mondeja Leyva", grupos: ["GAMMA"], rol: "asistente" }
];

// ================================
// CLASE PRINCIPAL DE LA APLICACIÓN
// ================================
class CursoGriegoApp {
    constructor() {
        this.usuarioActual = null;
        this.grupoSeleccionado = null;
        this.recuperacionActiva = false;
        // Escuchar el evento antes de que la vista de acceso pueda reemplazar la pantalla.
        this.authSubscription = window.vpsSupabase?.auth.onAuthStateChange((event, session) => {
            if (event === 'PASSWORD_RECOVERY' && session) {
                this.recuperacionActiva = true;
                this.mostrarFormularioNuevaContrasena();
            }
        });
        this.inicializar();
    }

    inicializar() {
        this.verificarAutenticacion();
        this.inicializarEventos();
    }

    // ================================
    // AUTENTICACIÓN
    // ================================
    async verificarAutenticacion() {
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        try {
            const ready = await window.VPS_SUPABASE_READY;
            const db = ready.client;
            const { data: sessionData, error: sessionError } = await db.auth.getSession();
            if (sessionError) throw sessionError;

            const session = sessionData?.session;
            if (session?.access_token) {
                const { data: authData, error: authError } = await db.auth.getUser(session.access_token);
                if (authError) {
                    if (authError.status === 401) await db.auth.signOut();
                    throw authError;
                }
                if (!authData?.user) throw new Error('No se pudo verificar la identidad de la sesión.');

                if (hashParams.get('type') === 'recovery') {
                    this.recuperacionActiva = true;
                    this.mostrarFormularioNuevaContrasena();
                    return;
                }

                await this.cargarUsuarioAutenticado(authData.user, db);
                this.mostrarDashboard();
                return;
            }
        } catch (error) {
            console.warn('No se pudo restaurar la sesión de Griego:', error.message);
            this.usuarioActual = null;
            localStorage.removeItem('usuarioActual');
            localStorage.removeItem('autenticado');
        }

        if (hashParams.get('type') === 'recovery') {
            try {
                const { data: { session } } = await (await window.VPS_SUPABASE_READY).client.auth.getSession();
                if (session) {
                    this.recuperacionActiva = true;
                    this.mostrarFormularioNuevaContrasena();
                    return;
                }
            } catch (error) {
                console.warn('No se pudo comprobar el enlace de recuperación:', error.message);
            }
        }
        if (!this.recuperacionActiva) this.mostrarSeleccionGrupo();
    }

    async cargarUsuarioAutenticado(user, db) {
        if (!user?.id) throw new Error('No se pudo identificar la cuenta.');
        const {data:profile,error:profileError}=await db.from('profiles').select('id,full_name,email,role,direction_title,account_status,is_active').eq('id',user.id).single();
        if(profileError)throw profileError;
        if(!profile||!profile.is_active||profile.account_status!=='active')throw new Error('Tu cuenta está inactiva. Contacta con Dirección.');
        let availableCourses=[];
        if(profile.role==='estudiante'){
            const {data:rows,error}=await db.from('enrollments').select('id,course_id,group_code,status,courses(id,slug,name)').eq('student_id',user.id).eq('status','active');
            if(error)throw error;
            availableCourses=(rows||[]).filter(r=>['griego-koine','hebreo-biblico'].includes(r.courses?.slug)).map(r=>({id:r.course_id,slug:r.courses.slug,name:r.courses.name,group_code:r.group_code||''}));
            const enrollment=availableCourses.find(r=>r.slug==='griego-koine');
            if(!enrollment)throw new Error('Tu cuenta no tiene matrícula activa en Griego Koiné.');
            this.usuarioActual={id:user.id,nombre:profile.full_name,email:profile.email,rol:'estudiante',esProfesor:false,grupo:enrollment.group_code,grupoNombre:enrollment.group_code?(CONFIG.GRUPOS?.[enrollment.group_code]?.nombre||'Grupo '+enrollment.group_code):'Griego Koiné',progreso:this.obtenerProgresoUsuario(user.id)};
        }else if(profile.role==='profesor'||profile.role==='direccion'){
            const {data:rows,error}=await db.from('course_teachers').select('course_id,courses(id,slug,name)').eq('teacher_id',user.id);
            if(error)throw error;
            availableCourses=profile.role==='direccion'?[{slug:'griego-koine',name:'Griego Koiné'},{slug:'hebreo-biblico',name:'Hebreo Bíblico'}]:(rows||[]).filter(r=>['griego-koine','hebreo-biblico'].includes(r.courses?.slug)).map(r=>({id:r.course_id,slug:r.courses.slug,name:r.courses.name}));
            if(profile.role==='profesor'&&!availableCourses.some(r=>r.slug==='griego-koine'))throw new Error('No tienes asignación docente en Griego Koiné.');
            this.usuarioActual={id:user.id,nombre:profile.full_name,email:profile.email,rol:profile.direction_title||profile.role,esProfesor:true,grupos:['ALFA','BETA','GAMMA'],permisos:['ver_todos_grupos','editar_contenido','ver_estadisticas']};
        }else throw new Error('Tu cuenta no tiene un rol habilitado para este curso.');
        this.usuarioActual.supabaseUserId=user.id;
        this.usuarioActual.cursoActual='griego-koine';
        document.body.classList.remove('campus-theme-griego','campus-theme-hebreo');
        document.body.classList.add('campus-theme-griego');
        this.usuarioActual.cursosDisponibles=availableCourses;
        localStorage.setItem('usuarioActual',JSON.stringify(this.usuarioActual));
        localStorage.setItem('autenticado','true');
        return this.usuarioActual;
    }

    generarSelectorCursos() {
        const u = this.usuarioActual || {};
        const rol = String(u.rol || u.role || '').toLowerCase();
        const esDireccion = rol.includes('direccion') || rol.includes('director') || (u.esProfesor && rol.includes('general'));
        const disponibles = u.cursosDisponibles || [];
        const tieneOtroCurso = esDireccion || disponibles.some(r => r.slug === 'hebreo-biblico');
        if (!tieneOtroCurso) return '';
        return `<label class="vps-course-switch vps-course-switch--griego-koine" aria-label="Cambiar entre cursos">
            <span>CAMBIAR ASIGNATURA</span>
            <select aria-label="Cambiar asignatura" onchange="if(this.value)window.location.assign(this.value)">
                <option value="" selected>Griego Koiné · actual</option>
                <option value="https://rol123-m.github.io/Curso-de-Hebreo-No-2.0/">Hebreo Bíblico</option>
            </select>
        </label>`;
    }

    mostrarFormularioNuevaContrasena() {
        const container = document.getElementById('app-container');
        if (!container) return;
        container.innerHTML = `
          <div class="login-container fade-in">
            <div class="login-header">
              <img src="mas logos.jpeg" alt="Ministerio Vivos para Servir" class="logo-main">
              <h1>Crear nueva contraseña</h1>
              <p class="text-muted">El enlace fue validado. Establece una contraseña nueva para tu cuenta.</p>
            </div>
            <form id="vps-recovery-form" class="vps-login-form">
              <div class="form-group"><label for="vps-new-password">Nueva contraseña</label><input id="vps-new-password" type="password" class="form-control" autocomplete="new-password" minlength="10" required></div>
              <div class="form-group"><label for="vps-confirm-password">Confirmar contraseña</label><input id="vps-confirm-password" type="password" class="form-control" autocomplete="new-password" minlength="10" required></div>
              <button type="submit" class="btn btn-block">Guardar nueva contraseña</button>
              <p class="text-muted" style="margin-top:14px">Usa al menos 10 caracteres. No reutilices una contraseña anterior.</p>
            </form>
            <div id="recoveryMessage" class="alert mt-20 d-none" role="status"></div>
          </div>`;
        document.getElementById('vps-recovery-form').addEventListener('submit', e => {
            e.preventDefault();
            this.guardarNuevaContrasena();
        });
    }

    async guardarNuevaContrasena() {
        const password = document.getElementById('vps-new-password')?.value || '';
        const confirmation = document.getElementById('vps-confirm-password')?.value || '';
        const message = document.getElementById('recoveryMessage');
        const button = document.querySelector('#vps-recovery-form button');
        const show = (text, success=false) => {
            message.textContent = text;
            message.className = 'alert mt-20 ' + (success ? 'alert-success' : 'alert-danger');
        };
        if (password.length < 10) return show('La contraseña debe tener al menos 10 caracteres.');
        if (password !== confirmation) return show('Las contraseñas no coinciden.');
        if (button) { button.disabled = true; button.textContent = 'Guardando…'; }
        try {
            const { client } = await window.VPS_SUPABASE_READY;
            const { error } = await client.auth.updateUser({ password });
            if (error) throw error;
            show('Contraseña actualizada correctamente. Ya puedes entrar con tu nueva contraseña.', true);
            const form = document.getElementById('vps-recovery-form');
            form.innerHTML = '<a class="btn btn-block" href="./">Ir al acceso de la plataforma</a>';
            this.recuperacionActiva = false;
        } catch (error) {
            show(error.message || 'No se pudo actualizar la contraseña. Solicita un enlace nuevo e inténtalo otra vez.');
            if (button) { button.disabled = false; button.textContent = 'Guardar nueva contraseña'; }
        }
    }

    async solicitarRecuperacion() {
        const email = document.getElementById('vps-email')?.value.trim();
        if (!email) return this.mostrarError('Escribe primero tu correo electrónico para enviarte el enlace.');
        const button = document.getElementById('vps-recovery-request');
        if (button) { button.disabled = true; button.textContent = 'Enviando enlace…'; }
        try {
            const { client } = await window.VPS_SUPABASE_READY;
            const redirectTo = window.location.origin + window.location.pathname;
            const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });
            if (error) throw error;
            this.mostrarError('Si la cuenta existe, recibirás un enlace para crear una contraseña nueva. Revisa tu correo.');
            const box = document.getElementById('loginError');
            box?.classList.remove('alert-danger');
            box?.classList.add('alert-success');
        } catch (error) {
            this.mostrarError(error.message || 'No se pudo enviar el enlace de recuperación.');
        } finally {
            if (button) { button.disabled = false; button.textContent = 'Olvidé mi contraseña'; }
        }
    }

    mostrarSeleccionGrupo() {
        const container = document.getElementById('app-container');
        container.innerHTML = `
          <div class="login-container fade-in">
            <div class="login-header">
              <img src="mas logos.jpeg" alt="Ministerio Vivos para Servir" class="logo-main">
              <h1>Curso de Griego Koiné</h1>
              <p class="text-muted">Convocatoria 2027 · Vivos para Servir</p>
            </div>
            <form id="vps-login-form" class="vps-login-form">
              <div class="form-group"><label for="vps-username">Nombre de usuario</label><input id="vps-username" type="text" class="form-control" autocomplete="username" autocapitalize="none" required></div>
              <div class="form-group"><label for="vps-password">Contraseña</label><input id="vps-password" type="password" class="form-control" autocomplete="current-password" required></div>
              <button type="submit" class="btn btn-block">Entrar a mi curso</button>
              <p class="text-muted" style="margin-top:14px">Utiliza las credenciales que te entregó la Dirección. Si la perdiste, solicita una nueva a Dirección.</p>
            </form>
            <div id="loginError" class="alert alert-danger mt-20 d-none"><span id="errorText"></span></div>
          </div>`;
        document.getElementById('vps-login-form').addEventListener('submit', e => { e.preventDefault(); this.login(); });
    }

    cargarEstudiantesGrupo() {
        const grupoSelect = document.getElementById('grupoSelect');
        const estudiantesContainer = document.getElementById('estudiantesContainer');
        const estudianteSelect = document.getElementById('estudianteSelect');
        const profesoresContainer = document.getElementById('profesoresContainer');
        
        this.grupoSeleccionado = grupoSelect.value;
        
        if (!this.grupoSeleccionado) {
            estudiantesContainer.classList.add('d-none');
            profesoresContainer.classList.add('d-none');
            return;
        }
        
        estudiantesContainer.classList.remove('d-none');
        estudianteSelect.innerHTML = '<option value="">-- Selecciona tu nombre --</option>';
        
        const estudiantes = ESTUDIANTES_POR_GRUPO[this.grupoSeleccionado];
        estudiantes.forEach(estudiante => {
            const option = document.createElement('option');
            option.value = estudiante.id;
            option.textContent = `${estudiante.id} - ${estudiante.nombre}`;
            estudianteSelect.appendChild(option);
        });
        
        profesoresContainer.classList.add('d-none');
    }

    mostrarFormularioProfesor() {
        const estudiantesContainer = document.getElementById('estudiantesContainer');
        const profesoresContainer = document.getElementById('profesoresContainer');
        const profesorSelect = document.getElementById('profesorSelect');
        const grupoSelect = document.getElementById('grupoSelect');
        
        estudiantesContainer.classList.add('d-none');
        profesorSelect.innerHTML = '<option value="">-- Selecciona tu nombre --</option>';
        
        PROFESORES.forEach(profesor => {
            const option = document.createElement('option');
            option.value = profesor.id;
            option.textContent = `${profesor.id} - ${profesor.nombre} (${profesor.rol})`;
            profesorSelect.appendChild(option);
        });
        
        profesoresContainer.classList.remove('d-none');
        grupoSelect.value = '';
    }

    async login() {
        const username = document.getElementById('vps-username')?.value.trim().toLowerCase();
        const password = document.getElementById('vps-password')?.value;
        if (!username || !password) return this.mostrarError('Escribe tu nombre de usuario y contraseña.');
        const email = username.includes('@') ? username : username + '@cuentas.vivosparaservir.invalid';
        if (!username.includes('@') && !/^[a-z0-9]+(?:[._][a-z0-9]+){0,4}$/.test(username)) return this.mostrarError('El nombre de usuario no tiene un formato válido.');
        const form = document.getElementById('vps-login-form');
        const button = form?.querySelector('button');
        if (button) { button.disabled = true; button.textContent = 'Verificando acceso…'; }
        try {
            const ready = await window.VPS_SUPABASE_READY;
            const db = ready.client;
            const { data: loginResult, error: loginError } = await db.functions.invoke('login-by-username', {
                body: { username, password }
            });
            if (loginError || loginResult?.error || !loginResult?.session) {
                throw new Error(loginResult?.error || loginError?.message || 'Credenciales no válidas.');
            }
            const { data: sessionData, error: sessionError } = await db.auth.setSession({
                access_token: loginResult.session.access_token,
                refresh_token: loginResult.session.refresh_token
            });
            if (sessionError || !sessionData.user) throw sessionError || new Error('No se pudo establecer la sesión.');
            const user = sessionData.user;
            await this.cargarUsuarioAutenticado(user, db);
            this.mostrarDashboard();
        } catch (error) {
            await window.vpsSupabase?.auth.signOut();
            this.mostrarError(error.message || 'No se pudo iniciar sesión.');
        } finally {
            if (button) { button.disabled = false; button.textContent = 'Entrar a mi curso'; }
        }
    }

    loginProfesor() {
        const profesorId = parseInt(document.getElementById('profesorSelect').value);
        const userId = document.getElementById('profesorId').value.trim();
        const password = document.getElementById('profesorPassword').value;
        
        if (!profesorId) {
            this.mostrarError('Debes seleccionar tu nombre');
            return;
        }
        
        if (!userId) {
            this.mostrarError('Debes ingresar tu ID de profesor');
            return;
        }
        
        if (!password) {
            this.mostrarError('Debes ingresar la contraseña');
            return;
        }
        
        if (userId !== profesorId.toString()) {
            this.mostrarError('El ID no coincide con el profesor seleccionado');
            return;
        }
        
        if (password === CONFIG.PASSWORD_UNICA || password === CONFIG.CODIGO_ADMIN) {
            const profesor = PROFESORES.find(p => p.id === profesorId);
            
            if (!profesor) {
                this.mostrarError('Profesor no encontrado');
                return;
            }
            
            const usuario = {
                id: profesorId.toString(),
                nombre: profesor.nombre,
                grupos: profesor.grupos,
                rol: profesor.rol,
                fechaRegistro: new Date().toISOString(),
                esProfesor: true,
                permisos: this.obtenerPermisosProfesor(profesor.rol)
            };
            
            localStorage.setItem('usuarioActual', JSON.stringify(usuario));
            localStorage.setItem('autenticado', 'true');
            
            this.usuarioActual = usuario;
            this.mostrarDashboard();
        } else {
            this.mostrarError('Contraseña incorrecta');
        }
    }

    obtenerPermisosProfesor(rol) {
        const permisos = {
            profesor_titular: ['ver_todos_grupos', 'editar_contenido', 'generar_codigos', 'ver_estadisticas', 'desbloquear_semanas'],
            profesor_asistente: ['ver_grupo_asignado', 'editar_contenido', 'ver_estadisticas'],
            profesora: ['ver_grupo_asignado', 'editar_contenido', 'ver_estadisticas'],
            facilitador: ['ver_grupo_asignado', 'ver_estadisticas'],
            asistente: ['ver_grupo_asignado']
        };
        
        return permisos[rol] || ['ver_grupo_asignado'];
    }

    async logout() {
        await window.vpsSupabase?.auth.signOut();
        localStorage.removeItem('usuarioActual');
        localStorage.removeItem('autenticado');
        this.usuarioActual = null;
        this.grupoSeleccionado = null;
        this.mostrarSeleccionGrupo();
    }

    // ================================
    // CÁLCULO DE SEMANA ACTUAL GLOBAL
    // ================================
    calcularSemanaActualGlobal() {
        const fechaInicio = new Date(CONFIG.FECHA_INICIO_GLOBAL);
        const hoy = new Date();
        
        // Si hoy es antes de la fecha de inicio, semana 0 (ninguna desbloqueada)
        if (hoy < fechaInicio) {
            return 0;
        }
        
        // Calcular diferencia en días
        const diffTiempo = hoy.getTime() - fechaInicio.getTime();
        const diffDias = Math.floor(diffTiempo / (1000 * 60 * 60 * 24));
        
        // Calcular semana actual (1 = primera semana)
        let semanaActual = Math.floor(diffDias / 7) + 1;
        
        // Limitar al total de semanas del curso
        return Math.min(semanaActual, CONFIG.TOTAL_SEMANAS);
    }

    // ================================
    // DASHBOARD
    // ================================
    mostrarDashboard() {
        const esProfesor = this.usuarioActual.esProfesor || false;
        const progreso = this.usuarioActual.progreso || {};
        const semanasHTML = this.generarGridSemanas();
        
        const container = document.getElementById('app-container');
        container.innerHTML = `
            <div class="dashboard fade-in">
                <!-- Header -->
                <div class="dashboard-header">
                    <div class="user-info">
                        <div class="user-avatar ${esProfesor ? 'avatar-profesor' : 'avatar-estudiante'}">
                            ${this.usuarioActual.nombre.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2>Bienvenido, ${this.usuarioActual.nombre}</h2>
                            <p class="text-muted">
                                ${esProfesor ? 
                                    `<i class="fas fa-chalkboard-teacher"></i> ${this.usuarioActual.rol} - ` : 
                                    `<i class="fas fa-user-graduate"></i> Estudiante - `}
                                ${this.usuarioActual.grupoNombre || 'Curso de Griego Koiné Elemental'}
                            </p>
                            ${!esProfesor ? `<p class="text-muted">ID: ${this.usuarioActual.id}</p>` : ''}
                        </div>
                    </div>
                    
                    <div class="user-actions">
                        ${this.generarSelectorCursos()}
                        <button onclick="app.logout()" class="btn btn-danger">
                            <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                        </button>
                    </div>
                </div>
                
                ${!esProfesor ? this.generarResumenProgreso(progreso) : ''}
                
                <!-- Semanas del Curso -->
                <div class="weeks-section">
                    <div class="section-title">
                        <i class="fas fa-road"></i>
                        <h3>Plan de Estudios (${CONFIG.TOTAL_SEMANAS} semanas)</h3>
                    </div>
                    <p class="text-muted mb-20">Haz clic en una semana para acceder a sus contenidos</p>
                    
                    <div class="weeks-grid" id="weeksGrid">
                        ${semanasHTML}
                    </div>
                </div>
                
                ${!esProfesor ? this.generarSeccionDesbloqueo() : ''}
            </div>
            
            <!-- Modal Desbloqueo -->
            <div class="modal" id="unlockModal">
                <div class="modal-content">
                    <span class="close-modal" onclick="app.cerrarModalDesbloqueo()">&times;</span>
                    <h3><i class="fas fa-unlock-alt"></i> Desbloquear Contenido</h3>
                    
                    <div class="form-group mt-20">
                        <label for="unlockCode">Código de Desbloqueo:</label>
                        <input type="text" id="unlockCode" class="form-control" 
                               placeholder="Código especial proporcionado por el profesor">
                    </div>
                    
                    <div class="form-group">
                        <label for="weekToUnlock">Semana a desbloquear:</label>
                        <select id="weekToUnlock" class="form-control">
                            ${Array.from({length: CONFIG.TOTAL_SEMANAS}, (_, i) => 
                                `<option value="${i + 1}">Semana ${i + 1}</option>`
                            ).join('')}
                        </select>
                    </div>
                    
                    <button onclick="app.desbloquearSemana()" class="btn btn-success btn-block mt-20">
                        <i class="fas fa-check"></i> Desbloquear
                    </button>
                    
                    <div id="unlockError" class="alert alert-danger mt-20 d-none">
                        <i class="fas fa-exclamation-circle"></i>
                        <span id="unlockErrorText"></span>
                    </div>
                </div>
            </div>
        `;
        
        this.inicializarEventosDashboard();
    }

    generarResumenProgreso(progreso) {
        return `
            <div class="progress-summary">
                <div class="section-title">
                    <i class="fas fa-chart-line"></i>
                    <h3>Tu Progreso</h3>
                </div>
                
                <div class="progress-cards">
                    <div class="progress-card">
                        <i class="fas fa-calendar-week"></i>
                        <div class="progress-number">${progreso.semanasCompletadas || 0}/${CONFIG.TOTAL_SEMANAS}</div>
                        <p>Semanas Completadas</p>
                    </div>
                    
                    <div class="progress-card">
                        <i class="fas fa-book"></i>
                        <div class="progress-number">${progreso.leccionesCompletadas || 0}</div>
                        <p>Lecciones</p>
                    </div>
                    
                    <div class="progress-card">
                        <i class="fas fa-gamepad"></i>
                        <div class="progress-number">${progreso.juegosCompletados || 0}</div>
                        <p>Juegos</p>
                    </div>
                    
                    <div class="progress-card">
                        <i class="fas fa-clipboard-check"></i>
                        <div class="progress-number">${progreso.examenesCompletados || 0}</div>
                        <p>Exámenes</p>
                    </div>
                </div>
            </div>
        `;
    }

    generarSeccionDesbloqueo() {
        return `
            <div class="mt-20 text-center">
                <button onclick="app.mostrarModalDesbloqueo()" class="btn btn-warning">
                    <i class="fas fa-unlock"></i> Desbloquear Semana con Código
                </button>
                <p class="text-muted mt-10"><small>¿Necesitas acceso anticipado? Solicita un código a tu profesor.</small></p>
            </div>
        `;
    }

    generarGridSemanas() {
        let html = '';
        const esProfesor = this.usuarioActual.esProfesor || false;
        const semanaActualGlobal = this.calcularSemanaActualGlobal();
        
        if (esProfesor) {
            // Vista para profesores - mostrar todas las semanas
            for (let semana = 1; semana <= CONFIG.TOTAL_SEMANAS; semana++) {
                const tituloSemana = this.obtenerTituloSemana(semana);
                
                html += `
                    <div class="week-card profesor-week" data-week="${semana}" onclick="app.abrirSemana(${semana})">
                        <div class="week-number">${semana}</div>
                        <h4>${tituloSemana.titulo}</h4>
                        <p class="text-muted">${tituloSemana.tema}</p>
                    </div>
                `;
            }
        } else {
            // Vista para estudiantes - lógica de desbloqueo por fecha global + códigos
            const semanasDesbloqueadas = JSON.parse(localStorage.getItem(`semanasDesbloqueadas_${this.usuarioActual.id}`) || '[]');
            const semanasCompletadas = JSON.parse(localStorage.getItem(`semanasCompletadas_${this.usuarioActual.id}`) || '[]');
            
            for (let semana = 1; semana <= CONFIG.TOTAL_SEMANAS; semana++) {
                // Una semana está desbloqueada si:
                // 1. Es menor o igual a la semana actual global, O
                // 2. Fue desbloqueada manualmente con código
                const estaDesbloqueada = semanasDesbloqueadas.includes(semana) || semana <= semanaActualGlobal;
                const estaCompletada = semanasCompletadas.includes(semana);
                const esActual = semana === semanaActualGlobal && !estaCompletada;
                
                let badge = '';
                if (esActual) {
                    badge = '<span class="week-badge" style="background: var(--warning);">Semana Actual</span>';
                } else if (estaCompletada) {
                    badge = '<span class="week-badge" style="background: var(--success);"><i class="fas fa-check"></i> Completada</span>';
                } else if (semanasDesbloqueadas.includes(semana) && semana > semanaActualGlobal) {
                    badge = '<span class="week-badge" style="background: var(--info);"><i class="fas fa-unlock"></i> Desbloqueada</span>';
                }
                
                const tituloSemana = this.obtenerTituloSemana(semana);
                
                html += `
                    <div class="week-card ${estaDesbloqueada ? '' : 'locked'} ${estaCompletada ? 'completed' : ''} ${esActual ? 'current' : ''}" 
                         data-week="${semana}" 
                         ${estaDesbloqueada ? `onclick="app.abrirSemana(${semana})"` : ''}>
                        ${badge}
                        <div class="week-number">${semana}</div>
                        <h4>${tituloSemana.titulo}</h4>
                        <p class="text-muted">${tituloSemana.tema}</p>
                        ${!estaDesbloqueada ? 
                            `<p><small><i class="fas fa-lock"></i> Disponible ${this.obtenerFechaDesbloqueo(semana)}</small></p>` : ''}
                    </div>
                `;
            }
        }
        
        return html;
    }

    obtenerTituloSemana(numero) {
        const semanas = {
            1: { titulo: "Alfabeto Griego", tema: "Introducción al alfabeto" },
            2: { titulo: "Sustantivos y Casos", tema: "Gramática básica" },
            3: { titulo: "Artículo Definido", tema: "Traducción inicial" },
            4: { titulo: "Preposiciones y Eimi", tema: "Verbo ser" },
            5: { titulo: "Adjetivos", tema: "Concordancia" },
            6: { titulo: "Tercera Declinación", tema: "Sustantivos" },
            7: { titulo: "Pronombres Personales", tema: "Primera y segunda" },
            8: { titulo: "Pronombres Personales", tema: "Tercera persona" },
            9: { titulo: "Pronombres Demostrativos", tema: "οὗτος, ἐκεῖνος" },
            10: { titulo: "Verbo - Presente", tema: "Activo Indicativo" },
            11: { titulo: "Verbos Contractos", tema: "Voz pasiva" },
            12: { titulo: "Futuro Activo", tema: "Medio Pasivo" },
            13: { titulo: "Imperfecto", tema: "Indicativo" },
            14: { titulo: "Segundo Aoristo", tema: "Formación" },
            15: { titulo: "Consolidación", tema: "Repaso general" },
            16: { titulo: "Primer Aoristo", tema: "Aoristo sigma" },
            17: { titulo: "Aoristo/Futuro Pasivo", tema: "Formas pasivas" },
            18: { titulo: "Perfecto", tema: "Tiempo perfecto" },
            19: { titulo: "Participios", tema: "Introducción" },
            20: { titulo: "Participios Adverbiales I", tema: "Circunstanciales" },
            21: { titulo: "Participios Adverbiales II", tema: "Causales" },
            22: { titulo: "Participios Adjetivales", tema: "Atributivos" },
            23: { titulo: "Participios Combinativos", tema: "Con artículo" },
            24: { titulo: "Subjuntivo", tema: "Modo subjuntivo" },
            25: { titulo: "Infinitivo", tema: "Oraciones infinitivas" },
            26: { titulo: "Imperativo", tema: "Modo imperativo" },
            27: { titulo: "Conjugaciones Atemáticas", tema: "Verbos irregulares" },
            28: { titulo: "Consolidación Final", tema: "Repaso completo" },
            29: { titulo: "Lectura Guiada I", tema: "Juan 1:1-18" },
            30: { titulo: "Lectura Guiada II", tema: "1 Juan 1:1-10" }
        };
        
        return semanas[numero] || { titulo: `Semana ${numero}`, tema: "Contenido del curso" };
    }

    obtenerFechaDesbloqueo(semana) {
        const fechaInicio = new Date(CONFIG.FECHA_INICIO_GLOBAL);
        const fechaDesbloqueo = new Date(fechaInicio.getTime() + ((semana - 1) * 7 * 24 * 60 * 60 * 1000));
        return fechaDesbloqueo.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
    }

    abrirSemana(numero) {
        localStorage.setItem('semanaActual', numero);
        window.location.href = `semana.html?semana=${numero}`;
    }

    // ================================
    // DESBLOQUEO CON CÓDIGO
    // ================================
    mostrarModalDesbloqueo() {
        document.getElementById('unlockModal').classList.add('active');
    }

    cerrarModalDesbloqueo() {
        document.getElementById('unlockModal').classList.remove('active');
    }

    desbloquearSemana() {
        const codigo = document.getElementById('unlockCode').value.trim();
        const semana = parseInt(document.getElementById('weekToUnlock').value);
        
        // Código para desbloquear todas las semanas
        if (codigo === 'DESBLOQUEAR_TODO') {
            this.desbloquearTodasSemanas();
            this.mostrarExito('¡Todas las semanas han sido desbloqueadas!');
        } 
        // Código para desbloquear una semana específica
        else if (codigo === `SEMANA_${semana}`) {
            this.agregarSemanaDesbloqueada(semana);
            this.mostrarExito(`¡Semana ${semana} desbloqueada!`);
        }
        // Código de administrador

        else {
            this.mostrarErrorDesbloqueo('Código de desbloqueo inválido');
        }
    }

    agregarSemanaDesbloqueada(semana) {
        const semanasDesbloqueadas = JSON.parse(localStorage.getItem(`semanasDesbloqueadas_${this.usuarioActual.id}`) || '[]');
        if (!semanasDesbloqueadas.includes(semana)) {
            semanasDesbloqueadas.push(semana);
            localStorage.setItem(`semanasDesbloqueadas_${this.usuarioActual.id}`, JSON.stringify(semanasDesbloqueadas));
            this.mostrarDashboard(); // Refrescar
        }
    }

    desbloquearTodasSemanas() {
        const todasSemanas = Array.from({length: CONFIG.TOTAL_SEMANAS}, (_, i) => i + 1);
        localStorage.setItem(`semanasDesbloqueadas_${this.usuarioActual.id}`, JSON.stringify(todasSemanas));
        this.mostrarDashboard(); // Refrescar
    }

    mostrarExito(mensaje) {
        this.cerrarModalDesbloqueo();
        alert(mensaje);
    }

    // ================================
    // PROGRESO
    // ================================
    obtenerProgresoUsuario(userId) {
        return JSON.parse(localStorage.getItem(`progreso_${userId}`)) || {
            semanasCompletadas: 0,
            leccionesCompletadas: 0,
            juegosCompletados: 0,
            examenesCompletados: 0,
            ultimaActividad: new Date().toISOString()
        };
    }

    // ================================
    // MENSAJES DE ERROR
    // ================================
    mostrarError(mensaje) {
        const error = document.getElementById('loginError');
        if (error) {
            document.getElementById('errorText').textContent = mensaje;
            error.classList.remove('d-none');
            setTimeout(() => error.classList.add('d-none'), 5000);
        } else {
            alert(`Error: ${mensaje}`);
        }
    }

    mostrarErrorDesbloqueo(mensaje) {
        const error = document.getElementById('unlockError');
        if (error) {
            document.getElementById('unlockErrorText').textContent = mensaje;
            error.classList.remove('d-none');
            setTimeout(() => error.classList.add('d-none'), 5000);
        }
    }

    // ================================
    // EVENTOS
    // ================================
    inicializarEventos() {
        document.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                if (document.getElementById('password')) {
                    this.login();
                } else if (document.getElementById('profesorPassword')) {
                    this.loginProfesor();
                }
            }
        });
        
        // Cerrar modal al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('active');
            }
        });
    }

    inicializarEventosDashboard() {
        // Los eventos se manejan con onclick
    }
}

// ================================
// INICIALIZAR APLICACIÓN
// ================================
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CursoGriegoApp();
});

// Añadir estilos CSS adicionales
const style = document.createElement('style');
style.textContent = `
    .avatar-profesor {
        background: linear-gradient(135deg, #8E44AD 0%, #9B59B6 100%) !important;
    }
    
    .avatar-estudiante {
        background: linear-gradient(135deg, #275c90 0%, #34495E 100%) !important;
    }
    
    .profesor-week {
        border: 2px dashed #8E44AD !important;
        background: rgba(142, 68, 173, 0.05) !important;
    }
    
    .profesor-week:hover {
        border-color: #6C3483 !important;
        background: rgba(142, 68, 173, 0.1) !important;
    }
    
    .btn-outline {
        background: transparent !important;
        border: 2px solid var(--primary) !important;
        color: var(--primary) !important;
    }
    
    .btn-outline:hover {
        background: var(--primary) !important;
        color: white !important;
    }
    
    .week-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        font-size: 0.7rem;
        padding: 3px 8px;
        border-radius: 20px;
        font-weight: 500;
        background: var(--info);
        color: white;
    }
    
    .modal {
        display: none;
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
        align-items: center;
        justify-content: center;
    }
    
    .modal.active {
        display: flex;
    }
    
    .modal-content {
        background: white;
        padding: 30px;
        border-radius: var(--radius);
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
    }
    
    .close-modal {
        float: right;
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
        color: var(--text-muted);
    }
    
    .close-modal:hover {
        color: var(--danger);
    }
`;
document.head.appendChild(style);
