// Textos para el test de mecanografía organizados por dificultad
const textsByDifficulty = {
    easy: [
        "La programación es el proceso de crear un conjunto de instrucciones que le dicen a una computadora cómo realizar una tarea.",
        "JavaScript es un lenguaje de programación que los desarrolladores utilizan para hacer páginas web interactivas.",
        "La calidad del software se refiere a la capacidad del software para satisfacer los requisitos especificados.",
        "Las buenas prácticas de desarrollo incluyen escribir código limpio y bien documentado para facilitar el mantenimiento.",
        "El testing de software es esencial para garantizar que las aplicaciones funcionen correctamente antes del despliegue."
    ],
    medium: [
        "El desarrollo ágil de software promueve la iteración continua y la mejora constante a lo largo del ciclo de vida del proyecto.",
        "Los principios SOLID son cinco principios de diseño orientado a objetos que faciliten el desarrollo de software mantenible.",
        "La refactorización del código mejora la estructura interna sin alterar su comportamiento externo, reduciendo la deja técnica.",
        "La integración continua permite a los desarrolladores fusionar cambios de código en un repositorio compartido frecuentemente.",
        "El control de versiones con Git facilita la colaboración entre equipos de desarrollo y el manejo de diferentes versiones del código."
    ],
    hard: [
        "La arquitectura de microservicios descompone una aplicación en servicios pequeños, independientes y débilmente acoplados.",
        "Los patrones de diseño como MVC separan la lógica de negocio de la interfaz de usuario para mejorar la mantenibilidad.",
        "La inyección de dependencias es una técnica donde un objeto recibe sus dependencias de otro objeto en lugar de crearlas internamente.",
        "El desarrollo guiado por pruebas (TDD) es una práctica donde las pruebas se escriben antes del código de producción.",
        "La contenerización con Docker permite empaquetar aplicaciones y sus dependencias en contenedores aislados para un despliegue consistente."
    ]
};

// Variables del test
let currentText = "";
let timer;
let timeLeft = 60;
let totalTime = 60;
let isTestRunning = false;
let startTime;
let errors = 0;
let totalTyped = 0;
let correctTyped = 0;
let currentDifficulty = "easy";

// Elementos DOM
const textDisplay = document.getElementById('text-display');
const textInput = document.getElementById('text-input');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const timerDisplay = document.getElementById('timer');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const errorsDisplay = document.getElementById('errors');
const results = document.getElementById('results');
const finalWpm = document.getElementById('final-wpm');
const finalAccuracy = document.getElementById('final-accuracy');
const finalErrors = document.getElementById('final-errors');
const timeTaken = document.getElementById('time-taken');
const timeSelect = document.getElementById('time-select');
const difficultySelect = document.getElementById('difficulty-select');

// Inicializar el test
function initTest() {
    // Obtener configuración actual
    totalTime = parseInt(timeSelect.value);
    timeLeft = totalTime;
    currentDifficulty = difficultySelect.value;
    
    // Seleccionar texto aleatorio según la dificultad
    const texts = textsByDifficulty[currentDifficulty];
    currentText = texts[Math.floor(Math.random() * texts.length)];
    
    // Mostrar texto con formato
    displayText();
    
    // Reiniciar variables
    errors = 0;
    totalTyped = 0;
    correctTyped = 0;
    isTestRunning = false;
    
    // Actualizar displays
    timerDisplay.textContent = timeLeft;
    wpmDisplay.textContent = '0';
    accuracyDisplay.textContent = '100%';
    errorsDisplay.textContent = '0';
    textInput.value = '';
    textInput.disabled = true;
    
    // Ocultar resultados
    results.style.display = 'none';
    
    // Configurar botones
    startBtn.disabled = false;
    resetBtn.disabled = true;
    
    // Reiniciar evaluación de desempeño
    resetPerformanceEvaluation();
    
    // Establecer foco en el botón de inicio
    startBtn.focus();
}

// Reiniciar evaluación de desempeño
function resetPerformanceEvaluation() {
    // Reiniciar porcentajes de texto a 0
    const porcentajes = document.querySelectorAll('.metric-value');
    porcentajes.forEach(p => {
        p.textContent = '0%';
    });

    // Reiniciar puntuación general
    const puntuacionGeneral = document.getElementById('quality-score');
    if (puntuacionGeneral) {
        puntuacionGeneral.textContent = '0.0';
        puntuacionGeneral.className = 'score-value poor'; // Vuelve a la clase por defecto
    }

    // Reiniciar las barras de progreso a 0%
    const funcMetricBar = document.getElementById('func-metric');
    const usabilityMetricBar = document.getElementById('usability-metric');
    const reliabilityMetricBar = document.getElementById('reliability-metric');

    if (funcMetricBar) funcMetricBar.style.width = '0%';
    if (usabilityMetricBar) usabilityMetricBar.style.width = '0%';
    if (reliabilityMetricBar) reliabilityMetricBar.style.width = '0%';
}

// Mostrar el texto con formato
function displayText() {
    textDisplay.innerHTML = '';
    for (let i = 0; i < currentText.length; i++) {
        const charSpan = document.createElement('span');
        charSpan.innerText = currentText[i];
        textDisplay.appendChild(charSpan);
    }
}

// Comenzar el test
function startTest() {
    if (isTestRunning) return;
    
    isTestRunning = true;
    startTime = new Date();
    textInput.disabled = false;
    textInput.focus();
    startBtn.disabled = true;
    resetBtn.disabled = false;
    
    // Iniciar temporizador
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}

// Finalizar el test
function endTest() {
    clearInterval(timer);
    isTestRunning = false;
    textInput.disabled = true;
    
    // Calcular métricas finales
    const timeElapsed = totalTime - timeLeft;
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();
    
    // Mostrar resultados
    displayResults(wpm, accuracy, timeElapsed);
    
    // Calcular y mostrar evaluación de desempeño
    updatePerformanceEvaluation(wpm, accuracy, errors, timeElapsed);
}

// Calcular palabras por minuto
function calculateWPM() {
    const timeElapsed = (totalTime - timeLeft) / 60; // en minutos
    // Asumimos que una palabra tiene 5 caracteres en promedio
    const words = correctTyped / 5;
    return timeElapsed > 0 ? Math.round(words / timeElapsed) : 0;
}

// Calcular precisión
function calculateAccuracy() {
    if (totalTyped === 0) return 100;
    return Math.round((correctTyped / totalTyped) * 100);
}

// Mostrar resultados
function displayResults(wpm, accuracy, timeElapsed) {
    finalWpm.textContent = wpm;
    finalAccuracy.textContent = accuracy + '%';
    finalErrors.textContent = errors;
    timeTaken.textContent = timeElapsed + 's';
    
    results.style.display = 'block';
    
    // Desplazarse suavemente a los resultados
    results.scrollIntoView({ behavior: 'smooth' });
}

// 🚀 ACTUALIZACIÓN CLAVE: Función corregida para mover las barras de progreso
function updatePerformanceEvaluation(wpm, accuracy, errors, timeElapsed) {
    // Cálculos directos y realistas
    const recuperacion = Math.min(100, accuracy + (errors === 0 ? 15 : errors <= 3 ? 10 : errors <= 7 ? 5 : 0));
    const comparativa = Math.min(100, (wpm / 50) * 100);
    const globalScore = Math.min(100, (wpm * 0.4 + accuracy * 0.6));
    const puntuacionGeneral = (globalScore / 100) * 5;
    
    // Usamos setTimeout para asegurar que la actualización visual se haga después de que el DOM esté estable.
    setTimeout(() => {
        // --- 1. ACTUALIZAR VALORES DE TEXTO (0%) ---
        const porcentajes = document.querySelectorAll('.metric-value');
        if (porcentajes.length >= 3) {
            porcentajes[0].textContent = Math.round(recuperacion) + '%';
            porcentajes[1].textContent = Math.round(comparativa) + '%';
            porcentajes[2].textContent = Math.round(globalScore) + '%';
        }
        
        // --- 2. ACTUALIZAR BARRAS DE PROGRESO (width: 0%) ---
        const funcMetricBar = document.getElementById('func-metric');
        const usabilityMetricBar = document.getElementById('usability-metric');
        const reliabilityMetricBar = document.getElementById('reliability-metric');
        
        if (funcMetricBar) {
            funcMetricBar.style.width = Math.round(recuperacion) + '%'; 
        }
        if (usabilityMetricBar) {
            usabilityMetricBar.style.width = Math.round(comparativa) + '%'; 
        }
        if (reliabilityMetricBar) {
            reliabilityMetricBar.style.width = Math.round(globalScore) + '%'; 
        }
        
        // --- 3. ACTUALIZAR PUNTUACIÓN GENERAL (0.0) ---
        const puntuacionGeneralElement = document.getElementById('quality-score');
        if (puntuacionGeneralElement) {
            puntuacionGeneralElement.textContent = puntuacionGeneral.toFixed(1);
            puntuacionGeneralElement.className = 'score-value ' + getScoreClass(puntuacionGeneral);
        }
        
        // Generar recomendaciones
        generateRecommendations(wpm, accuracy, errors, puntuacionGeneral);
        
    }, 100);
}

// Obtener clase CSS basada en la puntuación
function getScoreClass(score) {
    if (score >= 4) return 'excellent';
    if (score >= 3) return 'good';
    if (score >= 2) return 'average';
    return 'poor';
}

// Generar recomendaciones basadas en el rendimiento
function generateRecommendations(wpm, accuracy, errors, overallScore) {
    const recommendations = [];
    const recommendationsList = document.getElementById('recommendations-list');
    
    if (recommendationsList) {
        recommendationsList.innerHTML = '';
        
        // Recomendaciones basadas en velocidad
        if (wpm < 30) {
            recommendations.push("🎯 Practica la posición de manos y la escritura sin mirar el teclado para mejorar tu velocidad.");
        } else if (wpm < 50) {
            recommendations.push("🎯 Tu velocidad es buena, pero puedes mejorar con práctica constante de ejercicios específicos.");
        } else {
            recommendations.push("🚀 ¡Excelente velocidad! Mantén la práctica para conservar tu nivel.");
        }
        
        // Recomendaciones basadas en precisión
        if (accuracy < 85) {
            recommendations.push("🔸 Enfócate en la precisión. Es mejor escribir más lento pero con menos errores.");
        } else if (accuracy < 95) {
            recommendations.push("🔸 Buena precisión, pero puedes mejorar aún más revisando tu técnica.");
        } else {
            recommendations.push("✅ Excelente precisión y control de errores.");
        }
        
        // Recomendaciones basadas en errores
        if (errors > 15) {
            recommendations.push("📝 Reduce la velocidad para cometer menos errores y aumenta gradualmente el ritmo.");
        } else if (errors > 8) {
            recommendations.push("📝 Buen control de errores, pero puedes mejorar con ejercicios de precisión.");
        }
        
        // Recomendación general basada en puntuación
        if (overallScore < 2) {
            recommendations.push("💪 Enfócate en lo básico: posición correcta de manos y práctica diaria.");
        } else if (overallScore < 3) {
            recommendations.push("🌟 Buen progreso. Sigue practicando para alcanzar un nivel intermedio.");
        } else if (overallScore < 4) {
            recommendations.push("⭐ Nivel intermedio-alto. Practica textos más complejos para seguir mejorando.");
        } else {
            recommendations.push("🎉 ¡Excelente desempeño! Eres un mecanógrafo experimentado.");
        }
        
        // Mostrar recomendaciones
        recommendations.forEach(rec => {
            const recElement = document.createElement('div');
            recElement.className = 'recommendation-item';
            recElement.innerHTML = rec;
            recommendationsList.appendChild(recElement);
        });
    }
}

// Manejar entrada de texto
function handleInput() {
    if (!isTestRunning) return;
    
    const typedText = textInput.value;
    totalTyped = typedText.length;
    
    // Actualizar display de texto
    updateTextDisplay(typedText);
    
    // Actualizar métricas en tiempo real
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();
    
    wpmDisplay.textContent = wpm;
    accuracyDisplay.textContent = accuracy + '%';
    errorsDisplay.textContent = errors;
    
    // Verificar si se completó el texto
    if (typedText.length === currentText.length) {
        endTest();
    }
}

// Actualizar la visualización del texto con colores
function updateTextDisplay(typedText) {
    const textSpans = textDisplay.querySelectorAll('span');
    let newErrors = 0;
    let newCorrect = 0;
    
    for (let i = 0; i < textSpans.length; i++) {
        const charSpan = textSpans[i];
        
        if (i < typedText.length) {
            if (typedText[i] === currentText[i]) {
                charSpan.className = 'correct';
                newCorrect++;
            } else {
                charSpan.className = 'incorrect';
                newErrors++;
            }
        } else {
            charSpan.className = '';
        }
        
        // Resaltar carácter actual
        if (i === typedText.length) {
            charSpan.className = 'current-char';
        }
    }
    
    // Actualizar métricas
    errors = newErrors;
    correctTyped = newCorrect;
}

// Event listeners
startBtn.addEventListener('click', startTest);
resetBtn.addEventListener('click', initTest);
textInput.addEventListener('input', handleInput);
timeSelect.addEventListener('change', initTest);
difficultySelect.addEventListener('change', initTest);

// Inicializar el test al cargar la página
document.addEventListener('DOMContentLoaded', initTest);

// Manejar la tecla Escape para reiniciar
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        initTest();
    }
});

// Prevenir el comportamiento por defecto de Ctrl+A en el textarea
textInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'a') {
        e.preventDefault();
    }
});