// js/noticias.js
(function () {
  // Ruta relativa desde index.html
  const RUTA_JSON = "data/noticias.json?v=" + Date.now(); // cache-busting para pruebas

  // Soporta tus IDs actuales
  const contenedor = document.getElementById("news-list") 
                  || document.getElementById("lista-noticias");
  const loading = document.getElementById("noticias-loading");
  const errorMsg = document.getElementById("noticias-error");

  if (!contenedor || !loading || !errorMsg) {
    console.warn("[Noticias] Falta algún elemento requerido (#news-list/#lista-noticias, #noticias-loading, #noticias-error).");
    return;
  }

  const formatearFecha = (iso) => {
    try {
      const d = new Date(iso);
      return new Intl.DateTimeFormat("es-ES", {
        year: "numeric",
        month: "long",
        day: "2-digit"
      }).format(d);
    } catch {
      return iso;
    }
  };

  const crearTarjeta = (item) => {
    const a = document.createElement("a");
    a.className = "news-item";
    a.href = item.url || "#";
    a.setAttribute("aria-label", item.titulo || "Noticia");

    a.innerHTML = `
      <article>
        <div class="news-thumb">
          <img src="${item.imagen || 'images/placeholder.jpg'}" alt="${item.titulo || 'Noticia'}">
        </div>
        <div class="news-content">
          <h3>${item.titulo || 'Sin título'}</h3>
          ${item.fecha ? `<time datetime="${item.fecha}">${formatearFecha(item.fecha)}</time>` : ""}
          <p>${item.resumen || ''}</p>
          <span class="news-readmore">Leer más →</span>
        </div>
      </article>
    `;
    return a;
  };

  const cargarNoticias = async () => {
    try {
      console.log("[Noticias] Solicitando:", RUTA_JSON);
      const resp = await fetch(RUTA_JSON, { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status} ${resp.statusText}`);

      const data = await resp.json();
      console.log("[Noticias] JSON recibido:", data);

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("El JSON está vacío o no es un array.");
      }

      const ordenadas = [...data]
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
        .slice(0, 6);

      contenedor.innerHTML = "";
      ordenadas.forEach(n => contenedor.appendChild(crearTarjeta(n)));

      loading.hidden = true;
      contenedor.hidden = false;
      errorMsg.hidden = true;
    } catch (e) {
      console.error("[Noticias] Error cargando noticias:", e);
      loading.hidden = true;
      errorMsg.textContent = "No se pudieron cargar las noticias. Revisa la consola.";
      errorMsg.hidden = false;
    }
  };

  cargarNoticias();
})();
