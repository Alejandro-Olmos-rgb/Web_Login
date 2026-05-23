function register() {

  let usuarioInput = document.getElementById("registerUser");
  let passwordInput = document.getElementById("registerPass");
  let mensaje = document.getElementById("mensaje");

  // Verificar que existan los elementos
  if (!usuarioInput || !passwordInput) return;

  let usuario = usuarioInput.value;
  let password = passwordInput.value;

  if (usuario === "" || password === "") {
    mensaje.style.color = "red";
    mensaje.textContent = "Completa todos los campos";
    return;
  }

  // Guardar datos
  localStorage.setItem("usuario", usuario);
  localStorage.setItem("password", password);

  mensaje.style.color = "lightgreen";
  mensaje.textContent = "Registro exitoso";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
}



function login() {

  let usuarioInput = document.getElementById("loginUser");
  let passwordInput = document.getElementById("loginPass");
  let mensaje = document.getElementById("mensaje");

  // Verificar que existan
  if (!usuarioInput || !passwordInput) return;

  let usuario = usuarioInput.value;
  let password = passwordInput.value;

  let usuarioGuardado = localStorage.getItem("usuario");
  let passwordGuardada = localStorage.getItem("password");

  if (
    usuario === usuarioGuardado &&
    password === passwordGuardada
  ) {

    localStorage.setItem("usuarioActivo", usuario);

    mensaje.style.color = "lightgreen";
    mensaje.textContent = "Login correcto";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } else {

    mensaje.style.color = "red";
    mensaje.textContent = "Datos incorrectos";

  }
}

window.onload = function () {

  let usuarioTexto = document.getElementById("usuario");

  if (usuarioTexto) {

    let usuarioActivo =
      localStorage.getItem("usuarioActivo");

    usuarioTexto.textContent =
      "Usuario: " + usuarioActivo;
  }
}


function logout() {

  localStorage.removeItem("usuarioActivo");

  window.location.href = "index.html";

}