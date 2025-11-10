class SoftwareQualityAnalyzer {
    constructor() {
        this.currentMode = 'url';
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Selector de modo
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchMode(e.target.dataset.mode));
        });

        // Botones de análisis
        document.getElementById('analyze-url-btn').addEventListener('click', () => this.analyzeURL());
        document.getElementById('analyze-code-btn').addEventListener('click', () => this.analyzeCode());

        // Ejemplos de URLs
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.getElementById('url-input').value = e.target.dataset.url;
            });
        });

        // Botones de resultados
        document.getElementById('new-analysis-btn').addEventListener('click', () => this.resetAnalysis());
        document.getElementById('export-btn').addEventListener('click', () => this.exportReport());
    }

    switchMode(mode) {
        this.currentMode = mode;
        
        // Actualizar botones activos
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });

        // Mostrar pantalla correspondiente
        document.getElementById('url-screen').classList.toggle('active', mode === 'url');
        document.getElementById('code-screen').classList.toggle('active', mode === 'code');
    }

    // FUNCIÓN MEJORADA PARA VALIDAR URL
    isValidURL(string) {
        try {
            const url = new URL(string);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (_) {
            return false;
        }
    }

    // FUNCIÓN MEJORADA PARA VALIDAR CÓDIGO
    isValidCode(code) {
        // Eliminar espacios en blanco y verificar que tenga contenido real
        const cleanCode = code.trim().replace(/\s+/g, ' ');
        return cleanCode.length >= 10; // Mínimo 10 caracteres de código real
    }

    async analyzeURL() {
        const url = document.getElementById('url-input').value.trim();
        
        if (!url) {
            alert('❌ Por favor ingresa una URL válida');
            return;
        }

        // Validación mejorada de URL
        if (!this.isValidURL(url)) {
            alert('❌ Por favor ingresa una URL válida con formato http:// o https://');
            return;
        }

        this.showLoading('Analizando sitio web...');
        
        // Simulación de análisis
        setTimeout(() => {
            try {
                const results = this.generateURLResults(url);
                this.displayResults(results);
            } catch (error) {
                console.error('Error en análisis URL:', error);
                this.showScreen('url-screen');
                alert('❌ Error al analizar la URL. Por favor intenta nuevamente.');
            }
        }, 3000);
    }

    analyzeCode() {
        const code = document.getElementById('code-input').value.trim();
        const language = document.getElementById('language-select').value;
        
        if (!code) {
            alert('❌ Por favor ingresa código para analizar');
            return;
        }

        // Validación mejorada de código
        if (!this.isValidCode(code)) {
            alert('❌ El código debe tener al menos 10 caracteres de contenido real');
            return;
        }

        this.showLoading('Analizando código...');
        
        // Simulación de análisis con manejo de errores
        setTimeout(() => {
            try {
                const results = this.generateCodeResults(code, language);
                this.displayResults(results);
            } catch (error) {
                console.error('Error en análisis de código:', error);
                this.showScreen('code-screen');
                alert('❌ Error al analizar el código. Por favor verifica el formato.');
            }
        }, 2000);
    }

    generateURLResults(url) {
        // Simulación de métricas para URLs - más realistas
        const isSecure = url.startsWith('https://');
        const hasGoodDomain = url.includes('.com') || url.includes('.org') || url.includes('.net');
        
        return {
            performance: {
                score: Math.floor(Math.random() * 40) + 60, // 60-100
                details: {
                    loadTime: (Math.random() * 3 + 1).toFixed(2) + 's',
                    optimization: Math.random() > 0.5 ? 'Buena' : 'Regular'
                }
            },
            security: {
                score: isSecure ? Math.floor(Math.random() * 30) + 70 : Math.floor(Math.random() * 40) + 30,
                details: {
                    httpsStatus: isSecure ? 'Implementado' : 'No implementado',
                    vulnerabilities: Math.random() > 0.7 ? 'Críticas' : 'Menores'
                }
            },
            seo: {
                score: hasGoodDomain ? Math.floor(Math.random() * 45) + 55 : Math.floor(Math.random() * 30) + 40,
                details: {
                    metaTags: Math.random() > 0.3 ? 'Completos' : 'Incompletos',
                    structure: Math.random() > 0.4 ? 'Óptima' : 'Mejorable'
                }
            },
            code: {
                score: Math.floor(Math.random() * 35) + 65, // 65-100
                details: {
                    complexity: Math.random() > 0.6 ? 'Alta' : 'Moderada',
                    maintainability: Math.random() > 0.5 ? 'Buena' : 'Regular'
                }
            }
        };
    }

    generateCodeResults(code, language) {
        // Análisis básico del código - más realista
        const lines = code.split('\n').length;
        const complexity = this.calculateCodeComplexity(code, language);
        const hasComments = (code.includes('//') || code.includes('/*') || code.includes('#'));
        
        return {
            performance: {
                score: lines > 50 ? Math.floor(Math.random() * 30) + 60 : Math.floor(Math.random() * 40) + 50,
                details: {
                    loadTime: 'N/A',
                    optimization: complexity > 0.7 ? 'Mejorable' : 'Eficiente'
                }
            },
            security: {
                score: this.analyzeCodeSecurity(code, language),
                details: {
                    httpsStatus: 'N/A',
                    vulnerabilities: this.findSecurityIssues(code, language)
                }
            },
            seo: {
                score: language === 'html' ? this.analyzeSEO(code) : 0,
                details: {
                    metaTags: language === 'html' ? this.checkMetaTags(code) : 'N/A',
                    structure: this.analyzeStructure(code, language)
                }
            },
            code: {
                score: this.analyzeCodeQuality(code, language, lines),
                details: {
                    complexity: this.getComplexityLevel(complexity),
                    maintainability: hasComments ? 'Alta' : 'Media'
                }
            }
        };
    }

    calculateCodeComplexity(code, language) {
        // Análisis de complejidad más realista
        const lines = code.split('\n').length;
        let functions = 0;
        
        if (language === 'javascript') {
            functions = (code.match(/function|const\s+\w+\s*=|let\s+\w+\s*=/g) || []).length;
        } else if (language === 'python') {
            functions = (code.match(/def\s+\w+|class\s+\w+/g) || []).length;
        } else if (language === 'java') {
            functions = (code.match(/class\s+\w+|public|private|protected/g) || []).length;
        } else if (language === 'php') {
            functions = (code.match(/function\s+\w+|class\s+\w+/g) || []).length;
        } else if (language === 'css') {
            functions = (code.match(/@media|@keyframes|\.\w+|#\w+/g) || []).length;
        }
        
        return Math.min((functions / Math.max(lines, 1)) * 5, 1);
    }

    // FUNCIÓN FALTANTE - AGREGADA
    getComplexityLevel(complexity) {
        if (complexity < 0.3) return 'Baja';
        if (complexity < 0.7) return 'Media';
        return 'Alta';
    }

    analyzeCodeSecurity(code, language) {
        // Análisis de seguridad más estricto
        let score = 80;
        const securityIssues = [];
        
        // Detectar prácticas inseguras
        if (code.includes('eval(')) {
            securityIssues.push('eval');
            score -= 20;
        }
        if (code.includes('innerHTML') && !code.includes('textContent')) {
            securityIssues.push('XSS risk');
            score -= 15;
        }
        if (code.includes('password') && code.includes('console.log')) {
            securityIssues.push('log exposure');
            score -= 25;
        }
        if (code.includes('sql') && code.includes('concat')) {
            securityIssues.push('SQL injection risk');
            score -= 20;
        }
        
        return Math.max(score, 0);
    }

    analyzeCodeQuality(code, language, lines) {
        // Métricas de calidad más estrictas
        let score = 100;
        
        // Penalizaciones por malas prácticas
        if (lines > 200) score -= 15;
        if (lines > 500) score -= 20;
        if (code.includes('// TODO')) score -= 5;
        if (code.includes('// FIXME')) score -= 10;
        if ((code.match(/\{\}/g) || []).length > 10) score -= 5;
        
        // Bonificaciones por buenas prácticas
        if (code.includes('//')) score += 5; // Comentarios
        if (code.includes('const ') || code.includes('let ')) score += 5; // Variables modernas
        
        return Math.max(0, Math.min(100, score));
    }

    findSecurityIssues(code, language) {
        const issues = [];
        if (code.includes('eval(')) issues.push('Uso de eval()');
        if (code.includes('innerHTML') && language === 'javascript') issues.push('Posible XSS');
        if (code.includes('mysql_query') && language === 'php') issues.push('MySQL desactualizado');
        if (code.includes('md5(')) issues.push('Hash MD5 inseguro');
        
        return issues.length > 0 ? issues.join(', ') : 'Ninguna detectada';
    }

    analyzeSEO(code) {
        let score = 50;
        if (code.includes('<title>')) score += 15;
        if (code.includes('meta name="description"')) score += 15;
        if (code.includes('<h1>')) score += 10;
        if (code.includes('alt=')) score += 10;
        if (code.includes('<meta charset="utf-8"')) score += 5;
        if (code.includes('<meta name="viewport"')) score += 5;
        return Math.min(score, 100);
    }

    checkMetaTags(code) {
        const tags = [];
        if (code.includes('<title>')) tags.push('title');
        if (code.includes('meta name="description"')) tags.push('description');
        if (code.includes('meta name="keywords"')) tags.push('keywords');
        if (code.includes('meta charset="utf-8"')) tags.push('charset');
        if (code.includes('meta name="viewport"')) tags.push('viewport');
        return tags.length > 0 ? tags.join(', ') : 'Faltan meta tags';
    }

    analyzeStructure(code, language) {
        if (language === 'html') {
            const hasHeader = code.includes('<header>') || code.includes('<nav>');
            const hasMain = code.includes('<main>') || code.includes('<section>');
            const hasFooter = code.includes('<footer>');
            return hasHeader && hasMain && hasFooter ? 'Semántica' : 'Mejorable';
        }
        return 'Adecuada';
    }

    displayResults(results) {
        // Calcular puntuación total
        const totalScore = Math.round(
            (results.performance.score + 
             results.security.score + 
             results.seo.score + 
             results.code.score) / 4
        );

        // Actualizar puntuación total
        document.getElementById('total-score').textContent = totalScore;

        // Actualizar métricas individuales
        this.updateMetric('performance', results.performance);
        this.updateMetric('security', results.security);
        this.updateMetric('seo', results.seo);
        this.updateMetric('code', results.code);

        // Generar recomendaciones
        this.generateRecommendations(results, totalScore);

        // Mostrar pantalla de resultados
        this.showScreen('results-screen');
    }

    updateMetric(category, data) {
        document.getElementById(`${category}-score`).textContent = `${data.score}/100`;
        
        // Actualizar detalles
        const details = data.details;
        for (const [key, value] of Object.entries(details)) {
            const element = document.getElementById(key.replace(/([A-Z])/g, '-$1').toLowerCase());
            if (element) {
                element.textContent = value;
            }
        }
    }

    generateRecommendations(results, totalScore) {
        const recommendations = [];
        const listElement = document.getElementById('recommendations-list');
        listElement.innerHTML = '';

        // Recomendaciones basadas en métricas
        if (results.performance.score < 70) {
            recommendations.push({
                text: 'Optimiza el tiempo de carga y comprime recursos',
                type: 'warning'
            });
        }

        if (results.security.score < 80) {
            recommendations.push({
                text: 'Mejora las prácticas de seguridad y actualiza dependencias',
                type: 'critical'
            });
        }

        if (results.seo.score < 60) {
            recommendations.push({
                text: 'Implementa meta tags y mejora la estructura semántica',
                type: 'warning'
            });
        }

        if (results.code.score < 75) {
            recommendations.push({
                text: 'Refactoriza el código para mejorar mantenibilidad',
                type: 'info'
            });
        }

        if (totalScore >= 90) {
            recommendations.push({
                text: '¡Excelente calidad! Mantén estos estándares',
                type: 'success'
            });
        }

        if (totalScore < 60) {
            recommendations.push({
                text: 'Necesita mejoras significativas en múltiples áreas',
                type: 'critical'
            });
        }

        // Agregar recomendaciones al DOM
        recommendations.forEach(rec => {
            const item = document.createElement('div');
            item.className = `recommendation-item ${rec.type}`;
            item.innerHTML = `
                <span>${rec.text}</span>
            `;
            listElement.appendChild(item);
        });
    }

    showLoading(message) {
        document.getElementById('loading-message').textContent = message;
        this.showScreen('loading-screen');
        
        // Agregar timeout de seguridad para evitar que se quede pegado
        setTimeout(() => {
            if (document.getElementById('loading-screen').classList.contains('active')) {
                this.showScreen('url-screen');
                alert('⚠️ El análisis está tomando más tiempo de lo esperado. Por favor intenta nuevamente.');
            }
        }, 10000); // 10 segundos de timeout
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    resetAnalysis() {
        document.getElementById('url-input').value = '';
        document.getElementById('code-input').value = '';
        this.showScreen('url-screen');
    }

    exportReport() {
        const totalScore = document.getElementById('total-score').textContent;
        const report = `
ANÁLISIS DE CALIDAD DE SOFTWARE
===============================

Puntuación Total: ${totalScore}/100

Métricas:
- Rendimiento: ${document.getElementById('performance-score').textContent}
- Seguridad: ${document.getElementById('security-score').textContent}
- SEO: ${document.getElementById('seo-score').textContent}
- Calidad de Código: ${document.getElementById('code-score').textContent}

Recomendaciones:
${Array.from(document.querySelectorAll('.recommendation-item')).map(item => '- ' + item.textContent).join('\n')}

Generado el: ${new Date().toLocaleDateString()}
        `;

        // Crear y descargar archivo
        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `reporte-calidad-${new Date().getTime()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    new SoftwareQualityAnalyzer();
});