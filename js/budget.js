/**
 * GESTIÓN DE PRESUPUESTO
 * Calcula presupuesto dinámicamente según selecciones del usuario
 * CON VALIDACIONES COMPLETAS Y CONSISTENTES
 * Autor: TechSolutions
 * Fecha: 2025
 */

// Configuración de precios
const PRECIOS = {
    productos: {
        'web-basica': 2500,
        'web-avanzada': 5000,
        'app-movil': 8000,
        'cloud-infraestructura': 10000
    },
    extras: {
        'seo': 500,
        'mantenimiento': 300,
        'soporte-24-7': 800,
        'analytics': 400,
        'backup-automatico': 250
    }
};

// Variables globales
let presupuestoActual = {
    productoSeleccionado: null,
    precioProducto: 0,
    plazo: 0,
    descuentoPlazo: 0,
    extras: [],
    precioExtras: 0,
    total: 0
};

// Inicializar funcionalidad de presupuesto
document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('budget-form')) return;
    
    console.log('💰 Inicializando calculadora de presupuesto...');
    
    initBudgetForm();
    initValidations();
});

function initBudgetForm() {
    const form = document.getElementById('budget-form');
    
    // Listeners para producto
    const productoSelect = document.getElementById('producto');
    if (productoSelect) {
        productoSelect.addEventListener('change', handleProductoChange);
    }
    
    // Listeners para plazo
    const plazoInput = document.getElementById('plazo-dias');
    if (plazoInput) {
        plazoInput.addEventListener('input', handlePlazoChange);
    }
    
    // Listeners para extras
    const extrasCheckboxes = document.querySelectorAll('input[name="extras"]');
    extrasCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleExtrasChange);
    });
    
    // Listener para condiciones
    const condicionesCheckbox = document.getElementById('condiciones');
    if (condicionesCheckbox) {
        condicionesCheckbox.addEventListener('change', function() {
            validateCondiciones(this);
        });
    }
    
    // Submit del formulario
    form.addEventListener('submit', handleFormSubmit);
    
    // Actualizar presupuesto inicial
    calcularPresupuesto();
}

function handleProductoChange(e) {
    const productoValue = e.target.value;
    presupuestoActual.productoSeleccionado = productoValue;
    presupuestoActual.precioProducto = PRECIOS.productos[productoValue] || 0;
    
    // Validar el producto al cambiar
    if (productoValue) {
        clearFieldError(e.target);
    }
    
    calcularPresupuesto();
}

function handlePlazoChange(e) {
    const dias = parseInt(e.target.value) || 0;
    presupuestoActual.plazo = dias;
    
    // Calcular descuento según plazo
    if (dias < 30) {
        presupuestoActual.descuentoPlazo = 0;
    } else if (dias >= 30 && dias < 60) {
        presupuestoActual.descuentoPlazo = 5;
    } else if (dias >= 60 && dias < 90) {
        presupuestoActual.descuentoPlazo = 10;
    } else {
        presupuestoActual.descuentoPlazo = 15;
    }
    
    calcularPresupuesto();
}

function handleExtrasChange() {
    const extrasSeleccionados = document.querySelectorAll('input[name="extras"]:checked');
    presupuestoActual.extras = [];
    presupuestoActual.precioExtras = 0;
    
    extrasSeleccionados.forEach(checkbox => {
        const extraValue = checkbox.value;
        presupuestoActual.extras.push(extraValue);
        presupuestoActual.precioExtras += PRECIOS.extras[extraValue] || 0;
    });
    
    calcularPresupuesto();
}

function calcularPresupuesto() {
    const { precioProducto, descuentoPlazo, precioExtras } = presupuestoActual;
    
    // Calcular subtotal antes de descuento
    const subtotal = precioProducto + precioExtras;
    
    // Aplicar descuento por plazo
    const descuento = (subtotal * descuentoPlazo) / 100;
    const total = subtotal - descuento;
    
    presupuestoActual.total = total;
    
    // Actualizar UI
    actualizarVisualizacionPresupuesto(subtotal, descuento, total);
}

function actualizarVisualizacionPresupuesto(subtotal, descuento, total) {
    // Actualizar campo de presupuesto final
    const presupuestoDisplay = document.getElementById('presupuesto-final');
    if (presupuestoDisplay) {
        presupuestoDisplay.textContent = formatearMoneda(total);
    }
    
    // Actualizar desglose
    const desglose = document.getElementById('presupuesto-desglose');
    if (desglose) {
        let html = '<div class="desglose-content">';
        
        if (presupuestoActual.productoSeleccionado) {
            html += `
                <div class="desglose-item">
                    <span>Producto base:</span>
                    <span class="desglose-precio">${formatearMoneda(presupuestoActual.precioProducto)}</span>
                </div>
            `;
        }
        
        if (presupuestoActual.extras.length > 0) {
            html += `
                <div class="desglose-item">
                    <span>Extras (${presupuestoActual.extras.length}):</span>
                    <span class="desglose-precio">${formatearMoneda(presupuestoActual.precioExtras)}</span>
                </div>
            `;
        }
        
        html += `
            <div class="desglose-item desglose-subtotal">
                <span>Subtotal:</span>
                <span class="desglose-precio">${formatearMoneda(subtotal)}</span>
            </div>
        `;
        
        if (presupuestoActual.descuentoPlazo > 0) {
            html += `
                <div class="desglose-item desglose-descuento">
                    <span>Descuento por plazo (${presupuestoActual.descuentoPlazo}%):</span>
                    <span class="desglose-precio">-${formatearMoneda(descuento)}</span>
                </div>
            `;
        }
        
        html += `
            <div class="desglose-item desglose-total">
                <span><strong>TOTAL:</strong></span>
                <span class="desglose-precio"><strong>${formatearMoneda(total)}</strong></span>
            </div>
        `;
        
        html += '</div>';
        desglose.innerHTML = html;
    }
}

function formatearMoneda(cantidad) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
    }).format(cantidad);
}

function initValidations() {
    // Validación de nombre
    const nombreInput = document.getElementById('nombre');
    if (nombreInput) {
        nombreInput.addEventListener('blur', function() {
            validateNombre(this);
        });
        
        nombreInput.addEventListener('input', function() {
            if (this.value.length > 15) {
                this.value = this.value.substring(0, 15);
            }
            // Limpiar error mientras escribe
            if (this.value.trim()) {
                clearFieldError(this);
            }
        });
    }
    
    // Validación de apellidos
    const apellidosInput = document.getElementById('apellidos');
    if (apellidosInput) {
        apellidosInput.addEventListener('blur', function() {
            validateApellidos(this);
        });
        
        apellidosInput.addEventListener('input', function() {
            if (this.value.length > 40) {
                this.value = this.value.substring(0, 40);
            }
            // Limpiar error mientras escribe
            if (this.value.trim()) {
                clearFieldError(this);
            }
        });
    }
    
    // Validación de teléfono (AHORA OBLIGATORIO)
    const telefonoInput = document.getElementById('telefono');
    if (telefonoInput) {
        telefonoInput.addEventListener('blur', function() {
            validateTelefono(this);
        });
        
        telefonoInput.addEventListener('input', function() {
            // Solo permitir números
            this.value = this.value.replace(/\D/g, '');
            // Limitar a 9 dígitos
            if (this.value.length > 9) {
                this.value = this.value.substring(0, 9);
            }
            // Limpiar error mientras escribe
            if (this.value.length === 9) {
                clearFieldError(this);
            }
        });
    }
    
    // Validación de email
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateEmail(this);
        });
        
        emailInput.addEventListener('input', function() {
            // Limpiar error mientras escribe si parece válido
            if (this.value.includes('@') && this.value.includes('.')) {
                clearFieldError(this);
            }
        });
    }
    
    // Validación de producto
    const productoSelect = document.getElementById('producto');
    if (productoSelect) {
        productoSelect.addEventListener('change', function() {
            if (this.value) {
                clearFieldError(this);
            }
        });
    }
}

function validateNombre(input) {
    const value = input.value.trim();
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    
    if (!value) {
        showFieldError(input, 'El nombre es obligatorio');
        return false;
    }
    
    if (!regex.test(value)) {
        showFieldError(input, 'El nombre solo puede contener letras');
        return false;
    }
    
    if (value.length > 15) {
        showFieldError(input, 'El nombre no puede superar los 15 caracteres');
        return false;
    }
    
    clearFieldError(input);
    return true;
}

function validateApellidos(input) {
    const value = input.value.trim();
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    
    if (!value) {
        showFieldError(input, 'Los apellidos son obligatorios');
        return false;
    }
    
    if (!regex.test(value)) {
        showFieldError(input, 'Los apellidos solo pueden contener letras');
        return false;
    }
    
    if (value.length > 40) {
        showFieldError(input, 'Los apellidos no pueden superar los 40 caracteres');
        return false;
    }
    
    clearFieldError(input);
    return true;
}

function validateTelefono(input) {
    const value = input.value.trim();
    const regex = /^[679][0-9]{8}$/;
    
    // AHORA ES OBLIGATORIO
    if (!value) {
        showFieldError(input, 'El teléfono es obligatorio');
        return false;
    }
    
    if (!regex.test(value)) {
        showFieldError(input, 'El teléfono debe tener 9 dígitos y comenzar con 6, 7 o 9');
        return false;
    }
    
    clearFieldError(input);
    return true;
}

function validateEmail(input) {
    const value = input.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!value) {
        showFieldError(input, 'El email es obligatorio');
        return false;
    }
    
    if (!regex.test(value)) {
        showFieldError(input, 'El email no tiene un formato válido');
        return false;
    }
    
    clearFieldError(input);
    return true;
}

function validateProducto(select) {
    if (!select.value) {
        showFieldError(select, 'Debes seleccionar un producto');
        return false;
    }
    
    clearFieldError(select);
    return true;
}

function validateCondiciones(checkbox) {
    const errorDiv = checkbox.closest('.form-field').querySelector('.field-error');
    
    if (!checkbox.checked) {
        checkbox.closest('.checkbox-label').style.borderColor = '#e74c3c';
        if (errorDiv) {
            errorDiv.textContent = 'Debes aceptar la política de privacidad';
            errorDiv.style.display = 'block';
            errorDiv.style.color = '#e74c3c';
            errorDiv.style.marginTop = '0.5rem';
            errorDiv.style.fontSize = '0.9rem';
        }
        return false;
    }
    
    checkbox.closest('.checkbox-label').style.borderColor = '';
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
    return true;
}

function showFieldError(input, message) {
    input.classList.add('error');
    input.style.borderColor = '#e74c3c';
    
    // Buscar el div de error dentro del form-field
    const formField = input.closest('.form-field');
    let errorDiv = formField ? formField.querySelector('.field-error') : null;
    
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        if (formField) {
            formField.appendChild(errorDiv);
        } else {
            input.parentNode.insertBefore(errorDiv, input.nextSibling);
        }
    }
    
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.style.fontSize = '0.9rem';
}

function clearFieldError(input) {
    input.classList.remove('error');
    input.style.borderColor = '';
    
    const formField = input.closest('.form-field');
    const errorDiv = formField ? formField.querySelector('.field-error') : null;
    
    if (errorDiv) {
        errorDiv.style.display = 'none';
        errorDiv.textContent = '';
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    console.log('📋 Validando formulario de presupuesto...');
    
    // Obtener todos los campos
    const nombreInput = document.getElementById('nombre');
    const apellidosInput = document.getElementById('apellidos');
    const telefonoInput = document.getElementById('telefono');
    const emailInput = document.getElementById('email');
    const productoSelect = document.getElementById('producto');
    const condicionesCheckbox = document.getElementById('condiciones');
    
    let isValid = true;
    const errors = [];
    
    // Validar nombre
    if (!validateNombre(nombreInput)) {
        isValid = false;
        errors.push('Nombre inválido');
    }
    
    // Validar apellidos
    if (!validateApellidos(apellidosInput)) {
        isValid = false;
        errors.push('Apellidos inválidos');
    }
    
    // Validar teléfono (AHORA OBLIGATORIO)
    if (!validateTelefono(telefonoInput)) {
        isValid = false;
        errors.push('Teléfono inválido o vacío');
    }
    
    // Validar email
    if (!validateEmail(emailInput)) {
        isValid = false;
        errors.push('Email inválido');
    }
    
    // Validar producto
    if (!validateProducto(productoSelect)) {
        isValid = false;
        errors.push('Producto no seleccionado');
    }
    
    // Validar condiciones
    if (!validateCondiciones(condicionesCheckbox)) {
        isValid = false;
        errors.push('Política de privacidad no aceptada');
    }
    
    if (!isValid) {
        console.log('❌ Formulario con errores:', errors);
        
        // Scroll al primer error
        const firstError = document.querySelector('.error, .field-error[style*="display: block"]');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        if (window.TechSolutions) {
            window.TechSolutions.showNotification(
                'Por favor, completa todos los campos obligatorios correctamente', 
                'error'
            );
        } else {
            alert('Por favor, completa todos los campos obligatorios correctamente');
        }
        return;
    }
    
    // Formulario válido - simular envío
    console.log('✅ Formulario válido');
    console.log('Presupuesto:', presupuestoActual);
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Enviando presupuesto...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        if (window.TechSolutions) {
            window.TechSolutions.showNotification(
                `¡Presupuesto enviado correctamente! Total: ${formatearMoneda(presupuestoActual.total)}. Te contactaremos pronto.`, 
                'success'
            );
        } else {
            alert(`Presupuesto enviado: ${formatearMoneda(presupuestoActual.total)}`);
        }
        
        // Resetear formulario
        resetBudgetForm();
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}

// Función para resetear formulario manualmente
function resetBudgetForm() {
    const form = document.getElementById('budget-form');
    if (form) {
        form.reset();
        presupuestoActual = {
            productoSeleccionado: null,
            precioProducto: 0,
            plazo: 0,
            descuentoPlazo: 0,
            extras: [],
            precioExtras: 0,
            total: 0
        };
        calcularPresupuesto();
        
        // Limpiar todos los errores
        document.querySelectorAll('.field-error').forEach(error => {
            error.style.display = 'none';
            error.textContent = '';
        });
        document.querySelectorAll('.error').forEach(input => {
            input.classList.remove('error');
            input.style.borderColor = '';
        });
        document.querySelectorAll('.checkbox-label').forEach(label => {
            label.style.borderColor = '';
        });
    }
}

// Exportar funciones
if (typeof window !== 'undefined') {
    window.BudgetCalculator = {
        resetBudgetForm,
        calcularPresupuesto
    };
}