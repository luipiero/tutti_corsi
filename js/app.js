/* ==================================================
   CONFIGURACIÓN GENERAL
   ================================================== */

// Elementos principales del DOM
const menu = document.getElementById('menu');
const selector = document.getElementById('languageSelector');
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');

// Ruta actual
const currentPath = window.location.pathname;

// Lenguaje por defecto
const DEFAULT_LANGUAGE = 'javascript';

/* ==================================================
   DETECTAR LENGUAJE ACTUAL DESDE LA URL
   ================================================== */
/*
  Ejemplo de URL:
  /pages/php/variables.html

  parts = ["", "pages", "php", "variables.html"]
*/
function detectLanguage() {
  const parts = currentPath.split('/');
  return parts[2] || DEFAULT_LANGUAGE;
}

/* ==================================================
   CARGAR SIDEBAR SEGÚN LENGUAJE
   ================================================== */

async function loadSidebar(language) {
  try {
    const response = await fetch(`/data/${language}.json`);
    const data = await response.json();

    // Limpiar menú
    menu.innerHTML = '';

    // Recorrer secciones
    Object.entries(data).forEach(([section, items]) => {
      const group = document.createElement('div');
      group.className = 'menu-group';

      const title = document.createElement('button');
      title.className = 'menu-title';
      title.textContent = section;

      const list = document.createElement('div');
      list.className = 'menu-items';

      let hasActive = false;

      // Links de cada sección
      items.forEach(item => {
        const link = document.createElement('a');
        link.href = item.link;
        link.textContent = item.title;

        // Marcar activo
        if (currentPath.endsWith(item.link)) {
          link.classList.add('active');
          hasActive = true;
        }

        list.appendChild(link);
      });

      // Abrir sección si hay tema activo
      if (hasActive) {
        group.classList.add('open');
      }

      // Accordion
      title.addEventListener('click', () => {
        group.classList.toggle('open');
      });

      group.appendChild(title);
      group.appendChild(list);
      menu.appendChild(group);
    });

  } catch (error) {
    console.error('Error cargando sidebar:', error);
    menu.innerHTML = '<p>Error cargando menú</p>';
  }
}

/* ==================================================
   INICIALIZACIÓN
   ================================================== */

const currentLanguage = detectLanguage();

// Ajustar selector
if (selector) {
  selector.value = currentLanguage;
}

// Cargar sidebar
loadSidebar(currentLanguage);

/* ==================================================
   CAMBIO DE LENGUAJE DESDE SELECT
   ================================================== */

if (selector) {
  selector.addEventListener('change', (e) => {
    const language = e.target.value;
    window.location.href = `/pages/${language}/index.html`;
  });
}

/* ==================================================
   SIDEBAR MÓVIL
   ================================================== */

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

/* ==================================================
   CERRAR SIDEBAR AL CAMBIAR DE PÁGINA (MÓVIL)
   ================================================== */

menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    sidebar.classList.remove('open');
  }
});

/* ==================================================
   BOTÓN COPIAR CÓDIGO
   ================================================== */

document.querySelectorAll('.copy-btn').forEach(button => {
  button.addEventListener('click', () => {
    const code = button.nextElementSibling.innerText;
    navigator.clipboard.writeText(code);

    button.textContent = 'Copiado ✔';
    setTimeout(() => {
      button.textContent = 'Copiar';
    }, 1500);
  });
});

/* ==================================================
   BOTÓN VOLVER AL INICIO
   ================================================== */
const topBtn = document.getElementById('topBtn');

if (topBtn) {
  topBtn.addEventListener('click', () => {
    // Si estás en Home o quieres hacer scroll
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Si estás en una página de lenguaje, ir al inicio del lenguaje
      const language = detectLanguage();
      window.location.href = `/pages/${language}/index.html`;
    }
  });
}
