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

    const words = ["Analista de Datos", "SQL", "Power BI", "Excel"];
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
        role: 'Supervisor de Programación BI',
        company: 'Sector Financiero',
        period: 'Actual',
        current: true,
        activities: [
            'Liderazgo de iniciativas de Business Intelligence para optimizar la toma de decisiones estratégicas.',
            'Supervisión y garantía de la integridad de la información en flujos de datos complejos.',
            'Desarrollo, optimización y mantenimiento de procesos automatizados.',
            'Colaboración directa con stakeholders para traducir necesidades del negocio en soluciones técnicas.'
        ],
        tech: ['Power BI', 'Liderazgo', 'Análisis de Datos', 'Estrategia']
    },
    {
        id: 'exp2',
        role: 'Data Analyst & Database Manager',
        company: 'Sector Privado',
        period: '2021 - 2023',
        current: false,
        activities: [
            'Análisis exhaustivo de bases de datos utilizando consultas avanzadas en MySQL.',
            'Construcción de reportes ejecutivos y automatización de métricas (KPIs) a través de Excel.',
            'Diseño y mantenimiento de estructuras de bases de datos relacionales.',
            'Participación en la migración, limpieza y consolidación de datos (ETL).'
        ],
        tech: ['MySQL', 'Excel', 'Bases de Datos', 'ETL']
    },
    {
        id: 'exp3',
        role: 'Desarrollador de Software Web',
        company: 'Agencia de Tecnología',
        period: '2019 - 2021',
        current: false,
        activities: [
            'Desarrollo full-stack de aplicaciones web enfocadas en rendimiento y escalabilidad.',
            'Programación orientada a objetos y lógica de negocio implementando PHP y Java.',
            'Creación de interfaces de usuario dinámicas utilizando JavaScript, CSS y HTML.',
            'Mantenimiento de sistemas existentes y resolución de bugs en entornos de producción.'
        ],
        tech: ['PHP', 'Java', 'JavaScript', 'HTML/CSS']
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

        let techHtml = job.tech.map(t => `
            <span class="px-3 py-1 bg-slate-700/50 text-brand-300 rounded-full text-xs font-semibold border border-slate-600">${t}</span>
        `).join('');

        activityPanel.innerHTML = `
            <div class="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-700 pb-4 mb-6">
                <div>
                    <h3 class="text-2xl font-bold text-white mb-1">${job.role}</h3>
                    <div class="text-brand-400 font-medium">${job.company}</div>
                </div>
                <div class="mt-2 md:mt-0 text-slate-400 text-sm font-mono bg-slate-800 px-3 py-1 rounded-md border border-slate-700">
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
        btn.className = `timeline-btn snap-center shrink-0 w-64 text-left p-4 rounded-xl border-2 transition-all duration-300 hover:border-brand-400 focus:outline-none relative ${index === 0 ? 'border-brand-500 bg-slate-800' : 'border-slate-700 bg-slate-900'}`;
        
        btn.innerHTML = `
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-slate-900 z-20 indicator ${index === 0 ? 'bg-brand-500' : 'bg-slate-600'} transition-colors duration-300">
                ${job.current ? '<div class="absolute inset-0 rounded-full border-2 border-brand-500 pulse-ring"></div>' : ''}
            </div>
            <div class="text-sm text-brand-400 font-bold mb-1">${job.period}</div>
            <div class="text-white font-semibold truncate">${job.role}</div>
            <div class="text-xs text-slate-400 truncate mt-1">${job.company}</div>
        `;

        btn.addEventListener('click', () => renderActivities(index));
        timelineContainer.appendChild(btn);
    });

    renderActivities(0);
}

// --- GRÁFICAS DE CHART.JS ---
function initCharts() {
    const ctxRadar = document.getElementById('skillsRadarChart');
    if (ctxRadar) {
        new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: ['SQL', 'Power BI', 'Excel', 'Python / R', 'ETL', 'Bases de Datos'],
                datasets: [{
                    label: 'Nivel de Dominio',
                    data: [90, 85, 95, 70, 80, 85],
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
                labels: ['Visualización & BI', 'Análisis de Datos', 'Ingeniería/ETL', 'Gestión de BD'],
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