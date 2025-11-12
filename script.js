document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("calendario-container");

  const hoy = new Date();
  const mes = hoy.toLocaleString('es-ES', { month: 'long' });
  const año = hoy.getFullYear();
  const primerDia = new Date(año, hoy.getMonth(), 1);
  const ultimoDia = new Date(año, hoy.getMonth() + 1, 0);
  const diasMes = ultimoDia.getDate();
  const inicioSemana = primerDia.getDay() === 0 ? 6 : primerDia.getDay() - 1;

  // 🔹 Título del mes
  const titulo = document.createElement("div");
  titulo.className = "calendario-titulo";
  titulo.textContent = `${mes} ${año}`;
  contenedor.appendChild(titulo);

  // 🔹 Cabecera de días de la semana
  const diasSemana = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const cabecera = document.createElement("div");
  cabecera.className = "dias-semana";
  diasSemana.forEach(d => {
    const celda = document.createElement("div");
    celda.className = "cab-dia";
    celda.textContent = d;
    cabecera.appendChild(celda);
  });
  contenedor.appendChild(cabecera);

  // 🔹 Cuadrícula del mes
  const grid = document.createElement("div");
  grid.className = "mes-grid";

  // Cargar estado de gotas
  let gotasActivas = JSON.parse(localStorage.getItem("gotasActivas")) || {};

  // Espacios vacíos antes del primer día
  for (let i = 0; i < inicioSemana; i++) {
    const empty = document.createElement("div");
    empty.className = "dia-cell empty";
    grid.appendChild(empty);
  }

  // Días del mes con gotas
  for (let dia = 1; dia <= diasMes; dia++) {
    const celda = document.createElement("div");
    celda.className = "dia-cell";

    const numero = document.createElement("div");
    numero.className = "day-number";
    numero.textContent = dia;

    const gota = document.createElement("div");
    gota.className = "water-drop";

    // Mantener el estado si estaba activa
    if (gotasActivas[dia]) {
      gota.classList.add("active");
    }

    gota.addEventListener("click", () => {
      gota.classList.toggle("active");
      gotasActivas[dia] = gota.classList.contains("active");
      localStorage.setItem("gotasActivas", JSON.stringify(gotasActivas));
    });

    celda.appendChild(numero);
    celda.appendChild(gota);
    grid.appendChild(celda);
  }

  contenedor.appendChild(grid);

  // --- 📝 NOTAS ---
  const notaTextarea = document.getElementById("nota");

  // Evitar duplicación: solo asignar valor si existe
  const notaGuardada = localStorage.getItem("miNota");
  if (notaGuardada && notaTextarea.value === "") {
    notaTextarea.value = notaGuardada;
  }

  // Guardar nota automáticamente al escribir
  notaTextarea.addEventListener("input", () => {
    localStorage.setItem("miNota", notaTextarea.value);
  });

  // --- 📸 GALERÍA DE IMÁGENES ---
  const inputFoto = document.getElementById("fotoInput");
  const galeria = document.getElementById("galeria");

  // Cargar imágenes guardadas
  let fotosGuardadas = JSON.parse(localStorage.getItem("misFotos")) || [];

  function mostrarGaleria() {
    galeria.innerHTML = "";
    fotosGuardadas.forEach((src, index) => {
      const cont = document.createElement("div");
      cont.className = "img-container";

      const img = document.createElement("img");
      img.src = src;

      const btnBorrar = document.createElement("button");
      btnBorrar.className = "borrar-btn";
      btnBorrar.innerHTML = "🗑️";
      btnBorrar.addEventListener("click", () => {
        fotosGuardadas.splice(index, 1);
        localStorage.setItem("misFotos", JSON.stringify(fotosGuardadas));
        mostrarGaleria();
      });

      cont.appendChild(img);
      cont.appendChild(btnBorrar);
      galeria.appendChild(cont);
    });
  }

  mostrarGaleria();

  // Subir nueva imagen
  inputFoto.addEventListener("change", (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      fotosGuardadas.push(event.target.result);
      localStorage.setItem("misFotos", JSON.stringify(fotosGuardadas));
      mostrarGaleria();
    };
    reader.readAsDataURL(archivo);
  });

});
