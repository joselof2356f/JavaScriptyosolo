function validarAcceso() {

  // Usuarios y contraseñas guardados en un objeto
  const usuarios = {
    profe: "1234",
    jose: "1013342881"
  };

  let intentos = 0;
  const MAX_INTENTOS = 3;

  while (intentos < MAX_INTENTOS) {

    let usuario = prompt("Ingrese su usuario:");
    let contrasena = prompt("Ingrese su contraseña:");

    // Validación
    if (usuarios[usuario] === contrasena) {

      if (usuario === "profe") {
        console.log("Bienvenido porfesro santiago yosa");
      } else {
        console.log("Bienvenido Jose");
      }

      return;

    } else {
      intentos++;
      console.log("Datos incorrectos. Intento " + intentos + " de 3.");
    }
  }

  console.log("Usuario bloqueado. Ha superado el numero de intentos");
}

// ejecutar función
validarAcceso