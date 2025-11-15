function aplicarTema(tema) {
    document.body.classList.toggle("dark-mode", tema === 'dark');
    localStorage.setItem('theme', tema);
}

function inicializarTema() {
    var savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        aplicarTema(savedTheme);
        var boton = document.getElementById("btn-toggle-color");
        if (boton) {
            boton.textContent = savedTheme === 'dark' ? "Modo Claro" : "Modo Noche";
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    inicializarTema();

    var botonToggle = document.getElementById("btn-toggle-color");
    if (botonToggle) {
        botonToggle.addEventListener("click", function() {
            var currentTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            aplicarTema(currentTheme);
            this.textContent = currentTheme === 'dark' ? "Modo Claro" : "Modo Noche";
        });
    }

    var formulario = document.getElementById('formulario-registro');
    if (formulario) {
        var nombreInput = document.getElementById('nombre');
        var edadInput = document.getElementById('edad');
        var emailInput = document.getElementById('email');
        var comentarioInput = document.getElementById('comentario');
        var mensajeExito = document.getElementById('mensaje-exito');
        var errorNombre = document.getElementById('error-nombre');
        var errorEdad = document.getElementById('error-edad');
        var errorEmail = document.getElementById('error-email');
        var errorComentario = document.getElementById('error-comentario');

        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            var esNombreValido = validarCampo(nombreInput, errorNombre);
            var esEdadValida = validarCampo(edadInput, errorEdad);
            var esEmailValido = validarCampo(emailInput, errorEmail);
            var esComentarioValido = validarCampo(comentarioInput, errorComentario);

            if (esNombreValido && esEdadValida && esEmailValido && esComentarioValido) {
                alert("Mensaje enviado.");
                mensajeExito.textContent = "Formulario enviado";
                mensajeExito.style.display = 'block';
            } else {
                mensajeExito.textContent = "";
                mensajeExito.style.display = 'none';
            }
        });

        document.getElementById('btn-limpiar').addEventListener('click', function() {
            formulario.reset();
            mensajeExito.textContent = "";
            document.querySelectorAll('.mensaje-error').forEach(el => el.textContent = '');
            document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
        });
    }
});

function validarCampo(inputElement, errorElement) {
    if (inputElement.value.trim() === "") {
        errorElement.textContent = "Este campo es obligatorio.";
        errorElement.style.display = 'block';
        inputElement.classList.add('input-error');
        return false;
    } else {
        errorElement.textContent = "";
        errorElement.style.display = 'none';
        inputElement.classList.remove('input-error');
        return true;
    }
}