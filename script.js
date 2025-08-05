// Validación de DNI
function validateDNI(dni) {
    return dni.length === 8 && /^\d+$/.test(dni);
}

// Mostrar mensajes de error o éxito
function showMessage(message, isError = false) {
    const errorElement = document.getElementById('error-message');
    errorElement.textContent = message;
    errorElement.style.color = isError ? 'var(--error-color)' : 'var(--success-color)';
}

// Función para mostrar el formulario
function showForm() {
    const dni = document.getElementById('dni').value;
    if (validateDNI(dni)) {
        document.getElementById('registrationForm').style.display = 'block';
        showMessage('');
    } else {
        showMessage('Por favor ingrese un DNI válido de 8 dígitos', true);
    }
}

// Función para verificar DNI del referente
function verifyDNI() {
    const dni = document.getElementById('referral_dni').value;
    if (validateDNI(dni)) {
        alert('DNI válido');
    } else {
        alert('DNI inválido. Debe contener 8 dígitos numéricos.');
    }
}

// Validación de campos del formulario
function validateField(input) {
    if (input.hasAttribute('required') && !input.value) {
        input.classList.add('error');
        return false;
    }
    
    if (input.type === 'email' && input.value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(input.value)) {
            input.classList.add('error');
            return false;
        }
    }
    
    if (input.type === 'tel' && input.value) {
        if (!input.value.match(/^\d{9,10}$/)) {
            input.classList.add('error');
            return false;
        }
    }
    
    input.classList.remove('error');
    return true;
}

// Manejo del envío del formulario
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.registration-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    
    // Validar campos mientras el usuario escribe
    inputs.forEach(input => {
        input.addEventListener('input', () => validateField(input));
        input.addEventListener('blur', () => validateField(input));
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar todos los campos requeridos
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        // Si el formulario es válido, proceder con el envío
        if (isValid) {
            // Recopilar datos del formulario
            const formData = new FormData(form);
            const formDataObject = Object.fromEntries(formData.entries());

            fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataObject)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showMessage('Registro completado con éxito!');
                    form.reset();
                    document.getElementById('registrationForm').style.display = 'none';
                } else {
                    showMessage('Error al procesar el registro: ' + data.message, true);
                }
            })
            .catch(error => {
                showMessage('Error en el envío del formulario: ' + error.message, true);
            });
        } else {
            showMessage('Por favor, complete todos los campos requeridos correctamente', true);
        }
    });
});

// Script para el botón de volver arriba
document.addEventListener('DOMContentLoaded', function() {
    const scrollButton = document.getElementById('scroll-top-button');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    });
    
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});