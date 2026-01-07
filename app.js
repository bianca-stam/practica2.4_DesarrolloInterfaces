document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector('#formMatricula');

  const inputNombre = document.getElementById("nombre");
  const msgNombre = document.getElementById("msgNombre");
  inputNombre.addEventListener("input", validarNombre);

  const inputEdad = document.getElementById("edad");
  const msgEdad = document.getElementById("msgEdad");
  inputEdad.addEventListener("input", validarEdad);

  const inputEmail = document.getElementById("email");
  const msgEmail = document.getElementById("msgEmail");
  inputEmail.addEventListener("input", validarEmail);

  const seleccionCiclo = document.getElementById("ciclo");
  const msgCiclo = document.getElementById("msgCiclo");
  seleccionCiclo.addEventListener("change", validarSeleccion)

  const seleccionModulos = document.getElementsByName('modulos'); // ARRAY!
  const msgModulos = document.getElementById('msgMods');
  formulario.addEventListener("change", validarModulos);

  const aceptar = document.getElementById("acepto");
  const msgAcepto = document.getElementById("msgAcepto");
  formulario.addEventListener("change", validarAcepto);

  function validarNombre() {
    var valor = inputNombre.value.trim();

    if (valor.length < 3) {
      msgNombre.textContent = "Nombre inválido, inserte al menos tres caracteres";
      msgNombre.classList.add("msg-error");
      msgNombre.classList.remove("msg-ok");

      inputNombre.classList.add("campo-error");
      inputNombre.classList.remove("campo-ok");

      return false;
    } else {
      msgNombre.textContent = "Nombre válido";
      msgNombre.classList.add("msg-ok");
      msgNombre.classList.remove("msg-error");

      inputNombre.classList.add("campo-ok");
      inputNombre.classList.remove("campo-error");

      return true;
    }
  }

  function validarEdad() {
    var valor = inputEdad.value.trim();

    if (valor < 16 || valor > 60) {
      msgEdad.textContent = "Edad inválida, debe ser un número de 16 a 60";
      msgEdad.classList.add("msg-error");
      msgEdad.classList.remove("msg-ok");

      inputEdad.classList.add("campo-error");
      inputEdad.classList.remove("campo-ok");

      return false;
    } else {
      msgEdad.textContent = "Edad válida";
      msgEdad.classList.add("msg-ok");
      msgEdad.classList.remove("msg-error");

      inputEdad.classList.add("campo-ok");
      inputEdad.classList.remove("campo-error");

      return true;
    }
  }

  function validarEmail() {
    var valor = inputEmail.value.trim();

    if (!valor.includes("@") || !valor.includes(".") || valor.includes("yahoo.") || valor.length < 6) {
      // Mensaje en el HTML
      msgEmail.textContent = "Email inválido. \nDebe contener '@' y '.' con una longitud mínima de 6 caracteres \nNo se admiten emails del dominio 'yahoo.*' ";
      msgEmail.classList.add("msg-error");
      msgEmail.classList.remove("msg-ok");

      inputEmail.classList.add("campo-error");
      inputEmail.classList.remove("campo-ok");

      return false;
    } else {
      msgEmail.textContent = "Email válida";
      msgEmail.classList.add("msg-ok");
      msgEmail.classList.remove("msg-error");

      inputEmail.classList.add("campo-ok");
      inputEmail.classList.remove("campo-error");

      return true;
    }
  }

  function validarSeleccion() {
    var seleccionado = seleccionCiclo.value;

    if (seleccionado === "") {
      msgCiclo.textContent = "Debes seleccionar una opción"

      msgCiclo.classList.add("msg-error");
      msgCiclo.classList.remove("msg-ok");

      seleccionCiclo.classList.add("campo-error");
      seleccionCiclo.classList.remove("campo-ok");

      return false;
    } else {
      msgCiclo.textContent = "Opción " + seleccionado + " seleccionada."

      msgCiclo.classList.add("msg-ok");
      msgCiclo.classList.remove("msg-error");

      seleccionCiclo.classList.add("campo-ok");
      seleccionCiclo.classList.remove("campo-error");

      return true;
    }
  }

  function validarModulos() {
    let contador = 0;

    for (let i = 0; i < seleccionModulos.length; i++) {
      if (seleccionModulos[i].checked) {
        contador++;
      }
    }

    if (contador < 2) {
      msgModulos.textContent = "Debes seleccionar al menos 2 módulos.";

      msgModulos.classList.add("msg-error");
      msgModulos.classList.remove("msg-ok");

      return false;
    } else {
      msgModulos.textContent = "Más de 2 módulos seleccionados.";
      msgModulos.classList.add("msg-ok");
      msgModulos.classList.remove("msg-error");

      return true;
    }
  }

  function validarAcepto() {
    if (!aceptar.checked) {
      msgAcepto.textContent = "Debes aceptar las condiciones.";
      msgAcepto.classList.add("msg-error");
      msgAcepto.classList.remove("msg-ok");

      return false;
    } else {
      msgAcepto.textContent = "Condiciones aceptadas";
      msgAcepto.classList.add("msg-ok");
      msgAcepto.classList.remove("msg-error");

      return true;
    }
  }

  formulario.addEventListener("submit", (event) => {
    // Ejecutamos todas las funciones y guardamos sus resultados
    const nombreEsValido = validarNombre();
    const edadEsValida = validarEdad();
    const emailEsValido = validarEmail();
    const seleccionEsValida = validarSeleccion();
    const modulosSeleccionados = validarModulos();
    const condicionesAceptadas = validarAcepto();

    // Si ALGUNA es falsa, detenemos el envío
    if (!nombreEsValido || !edadEsValida || !emailEsValido || !seleccionEsValida || !modulosSeleccionados || !condicionesAceptadas) {
      event.preventDefault();
      alert("Por favor, revisa los errores en el formulario.");
    } else {

      var modulos = "";

      for (let i = 0; i < seleccionModulos.length; i++) {
        if (seleccionModulos[i].checked) {
          modulos += seleccionModulos[i].value + ", ";
        }
      }
      modulos = modulos.slice(0, -2);

      alert("- Nombre: " + inputNombre.value +
        "\n- Edad: " + inputEdad.value +
        "\n- Email: " + inputEmail.value +
        "\n- Ciclo: " + seleccionCiclo.value +
        "\n- Módulos: " + modulos);


    }
  });

  formulario.addEventListener("reset", () => {
    const mensajes = document.querySelectorAll('.msg');
    const campos = document.querySelectorAll('.campo-error, .campo-ok');

    // Limpiamos el texto de los mensajes y quitamos sus clases
    mensajes.forEach(m => {
      m.textContent = "";
      m.classList.remove("msg-error", "msg-ok");
    });

    // Quitamos los colores de los bordes de los inputs
    campos.forEach(c => {
      c.classList.remove("campo-error", "campo-ok");
    });
    console.log("Formulario limpiado con éxito");
  });

});



