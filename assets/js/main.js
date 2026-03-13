// ==========================================
// PORTAFOLIO - LÓGICA PRINCIPAL
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initScrollAnimations();
    initExperienceTimeline();
    initCharts();
});

// --- EFECTO DE MÁQUINA DE ESCRIBIR ---
function initTypewriter() {
    const textElement = document.getElementById('typewriter-text');
    if (!textElement) return;

    const words = ["Desarrollador Web", "HTML & CSS", "JavaScript", "JAVA", "PHP"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = 100;
        if (isDeleting) typeSpeed /= 2;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex++;
            if (wordIndex === words.length) wordIndex = 0;
            typeSpeed = 500; 
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// --- ANIMACIONES DE SCROLL ---
function initScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.15 });

    elements.forEach(el => observer.observe(el));
}

// --- LÍNEA DE TIEMPO DE EXPERIENCIA ---
const workExperience = [
    {
        id: 'exp1',
        role: 'Supervisor de Programación',
        company: 'Nuestra Caja S.A. de C.V. (Sector Financiero)',
        period: '2021 - Actual',
        salary: '$10,000.00',
        current: true,
        activities: [
            'Diseño y desarrollo Full-Stack de aplicaciones web escalables utilizando Java.',
            'Control de versiones y gestión de código fuente utilizando Git en flujos de trabajo colaborativos.',
            'Arquitectura de datos: Diseño e implementación de procesos ETL (Extracción, Transformación y Carga).',
            'Aseguramiento de la calidad de la información mediante la creación de vistas, Stored Procedures y scripts en MySQL y PostgreSQL.',
            'Desarrollo, optimización y mantenimiento de herramientas automatizadas para la generación de reportes operativos.',
            'Desarrollo y automatización de reportes ejecutivos en Grails para garantizar el cumplimiento normativo en reportes regulatorios oficiales (CNBV).'
        ],
        tech: ['Grails','HTML & CSS', 'SQL', 'Java', 'Git', 'JavaScript']
    },
    {
        id: 'exp2',
        role: 'Supervisor de Negocios y Aplicaciones',
        company: 'Nuestra Caja S.A. de C.V. (Sector Financiero)',
        period: '2020 - 2021',
        salary: '$10,000.00',
        current: false,
        activities: [
            'Levantamiento de requerimientos técnicos y diseño de flujos de interacción entre aplicaciones web y procesos operativos del negocio.',
            'Ejecución de pruebas de calidad (QA) y validación funcional en desarrollos web para asegurar la estabilidad y correcta implementación del software.',
            'Arquitectura de datos: Diseño, modelado y mantenimiento continuo de bases de datos relacionales.',
            'Análisis de información mediante consultas optimizadas en MySQL.',
            'Ejecución de procesos ETL corporativos: Participación activa en la extracción, limpieza, migración y consolidación de datos.',
            'Estructuración, limpieza y análisis de datos en Excel para garantizar el cumplimiento normativo en reportes regulatorios oficiales (CNBV).'
        ],
        tech: ['MySQL', 'QA / Testing', 'Excel', 'Requerimientos', 'ETL','Excel']
    },
    {
        id: 'exp3',
        role: 'Supervisor de Desarrollo',
        company: 'Nuestra Caja S.A. de C.V. (Sector Financiero)',
        period: '2019 - 2020',
        salary: '$8,000.00',
        current: false,
        activities: [
            'Mantenimiento evolutivo, soporte técnico y resolución eficiente de incidencias (bug fixing) en entornos críticos de producción.',
            'Desarrollo e implementación de interfaces Front-End interactivas, optimizadas para rendimiento y escalabilidad.',
            'Diseño y maquetación de experiencias de usuario (UX/UI) dinámicas utilizando tecnologías web (JavaScript, HTML5, CSS3).',
            'Control de versiones y gestión de código fuente utilizando Git para asegurar la integridad en flujos de trabajo colaborativos.',
            'Estructuración, limpieza y análisis de datos en Excel para garantizar el cumplimiento normativo en reportes regulatorios oficiales (CNBV).'
        ],
        tech: ['PHP', 'Java', 'JavaScript', 'HTML/CSS', 'Git', 'Excel']
    },
    {
        id: 'exp4',
        role: 'Supervisor de Operaciones',
        company: 'Nuestra Caja S.A. de C.V. (Sector Financiero)',
        period: '2018 - 2019',
        salary: '$7,000.00',
        current: false,
        activities: [
            'Supervisión operativa y auditoría en sucursales para asegurar el estricto cumplimiento normativo y la estandarización de procesos.',
            'Análisis de métricas operativas y elaboración de reportes de gestión para la identificación estratégica de áreas de mejora continua.',
            'Gestión integral de la operación financiera, dominando y optimizando los flujos de trabajo en roles clave (Cajas, Atención Ejecutiva y Gerencia).',
            'Resolución de requerimientos de socios y atención directa, elevando los estándares de satisfacción y calidad en el servicio de la institución.'
        ],
        tech: ['Análisis de Procesos', 'Cumplimiento Normativo', 'Gestión Operativa', 'Atención al Cliente']
    }
];

function initExperienceTimeline() {
    const timelineContainer = document.getElementById('timeline-container');
    const activityPanel = document.getElementById('activity-panel');
    
    if (!timelineContainer || !activityPanel) return;

    function renderActivities(jobIndex) {
        const job = workExperience[jobIndex];
        
        activityPanel.classList.remove('fade-content');
        void activityPanel.offsetWidth;
        activityPanel.classList.add('fade-content');

        let activitiesHtml = job.activities.map(act => `
            <li class="flex items-start text-slate-300 mb-3">
                <svg class="w-5 h-5 text-brand-500 mr-3 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span>${act}</span>
            </li>
        `).join('');

        // Mantenemos los tags mejorados
        let techHtml = job.tech.map(t => `
            <span class="px-3 py-1 bg-slate-700 text-sky-200 rounded-full text-xs font-semibold border border-slate-500 shadow-sm">${t}</span>
        `).join('');

        // Actualizamos el panel para mostrar el salario a la izquierda
        activityPanel.innerHTML = `
            <div class="flex flex-col md:flex-row md:items-start justify-between border-b border-slate-700 pb-4 mb-6">
                <div class="text-left">
                    <h3 class="text-2xl font-bold text-white mb-1">${job.role}</h3>
                    <div class="text-white font-semibold truncate mt-2">${job.company}</div>
                    <div class="text-emerald-400 text-sm font-semibold mt-2 flex items-center">
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        Salario: ${job.salary}
                    </div>
                </div>
                <div class="mt-4 md:mt-0 text-slate-300 text-sm font-mono bg-slate-800 px-3 py-1 rounded-md border border-slate-600 h-fit self-start md:self-auto">
                    ${job.period}
                </div>
            </div>
            <ul class="mb-8">
                ${activitiesHtml}
            </ul>
            <div class="flex flex-wrap gap-2">
                ${techHtml}
            </div>
        `;

        document.querySelectorAll('.timeline-btn').forEach((btn, idx) => {
            if (idx === jobIndex) {
                btn.classList.add('border-brand-500', 'bg-slate-800');
                btn.classList.remove('border-slate-700', 'bg-slate-900');
                btn.querySelector('.indicator').classList.add('bg-brand-500');
                btn.querySelector('.indicator').classList.remove('bg-slate-600');
            } else {
                btn.classList.remove('border-brand-500', 'bg-slate-800');
                btn.classList.add('border-slate-700', 'bg-slate-900');
                btn.querySelector('.indicator').classList.remove('bg-brand-500');
                btn.querySelector('.indicator').classList.add('bg-slate-600');
            }
        });
    }

    workExperience.forEach((job, index) => {
        const btn = document.createElement('button');
        // Se agregó 'select-none' para evitar subrayar texto al arrastrar el contenedor
        btn.className = `timeline-btn snap-center shrink-0 w-64 text-left p-4 pt-5 rounded-xl border-2 transition-all duration-300 hover:border-brand-400 focus:outline-none relative select-none ${index === 0 ? 'border-brand-500 bg-slate-800' : 'border-slate-700 bg-slate-900'}`;
        
        btn.innerHTML = `
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-slate-900 z-20 indicator ${index === 0 ? 'bg-brand-500' : 'bg-slate-600'} transition-colors duration-300">
                ${job.current ? '<div class="absolute inset-0 rounded-full border-2 border-brand-500 pulse-ring"></div>' : ''}
            </div>
            
            <div class="absolute top-2 right-3 text-xs text-sky-300 font-semibold bg-sky-900/50 px-2 py-0.5 rounded-md border border-sky-800/50">
                ${job.period}
            </div>
            
            <div class="text-white font-semibold truncate mt-2">${job.role}</div>
            <div class="text-white font-medium truncate mt-2">${job.company}</div>
            
            <div class="text-xs font-semibold text-emerald-400 mt-3 text-left bg-emerald-900/20 inline-block px-2 py-1 rounded border border-emerald-800/30">
                ${job.salary}
            </div>
        `;

        btn.addEventListener('click', () => renderActivities(index));
        timelineContainer.appendChild(btn);
    });

    renderActivities(0);

    // =========================================================
    // LÓGICA DE NAVEGACIÓN CON FLECHAS (SCROLL)
    // =========================================================
    const btnLeft = document.getElementById('btn-scroll-left');
    const btnRight = document.getElementById('btn-scroll-right');
    
    // Ancho aproximado de la tarjeta + gap para calcular cuánto avanzar
    const scrollAmount = 280; 

    if (btnLeft && btnRight) {
        btnLeft.addEventListener('click', () => {
            timelineContainer.scrollBy({
                top: 0,
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        btnRight.addEventListener('click', () => {
            timelineContainer.scrollBy({
                top: 0,
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Opcional: Ocultar la flecha izquierda si estamos al principio, y la derecha si estamos al final
        timelineContainer.addEventListener('scroll', () => {
            // Si está hasta la izquierda
            if (timelineContainer.scrollLeft <= 0) {
                btnLeft.style.visibility = 'hidden';
                btnLeft.style.opacity = '0';
            } else {
                btnLeft.style.visibility = 'visible';
                // La opacidad la maneja el hover del CSS (group-hover), pero la forzamos a vacío para no sobreescribir la clase
                btnLeft.style.opacity = ''; 
            }

            // Si está hasta la derecha
            const maxScroll = timelineContainer.scrollWidth - timelineContainer.clientWidth;
            if (Math.ceil(timelineContainer.scrollLeft) >= maxScroll) {
                btnRight.style.visibility = 'hidden';
                btnRight.style.opacity = '0';
            } else {
                btnRight.style.visibility = 'visible';
                btnRight.style.opacity = '';
            }
        });

        // Disparar el evento scroll una vez al inicio para verificar la posición inicial
        timelineContainer.dispatchEvent(new Event('scroll'));
    }
}
// (Fin de la función initExperienceTimeline)

// --- GRÁFICAS DE CHART.JS ---
function initCharts() {
    const ctxRadar = document.getElementById('skillsRadarChart');
    if (ctxRadar) {
        new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: ['SQL', 'HTML/CSS', 'Java', 'PHP', 'GIT', 'Grails'],
                datasets: [{
                    label: 'Nivel de Dominio',
                    data: [95, 95, 95, 95, 95, 95],
                    backgroundColor: 'rgba(14, 165, 233, 0.2)', 
                    borderColor: '#0ea5e9',
                    pointBackgroundColor: '#0284c7', 
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#0284c7',
                    borderWidth: 2,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(148, 163, 184, 0.3)' },
                        grid: { color: 'rgba(148, 163, 184, 0.3)' },
                        pointLabels: {
                            font: { family: "'Inter', sans-serif", size: 11, weight: '600' },
                            color: '#475569' 
                        },
                        ticks: { display: false, min: 0, max: 100 }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        padding: 10,
                        cornerRadius: 8,
                    }
                }
            }
        });
    }

    const ctxDoughnut = document.getElementById('focusDoughnutChart');
    if (ctxDoughnut) {
        new Chart(ctxDoughnut, {
            type: 'doughnut',
            data: {
                labels: ['Desarrollo Web', 'Git', 'SQL', 'Diseño'],
                datasets: [{
                    data: [35, 30, 20, 15], 
                    backgroundColor: ['#0ea5e9', '#10b981', '#f59e0b', '#6366f1'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: { family: "'Inter', sans-serif", size: 12 },
                            color: '#475569',
                            usePointStyle: true,
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return ' ' + context.label + ': ' + context.raw + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}