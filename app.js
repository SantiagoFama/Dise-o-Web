const API_BASE = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';

function showElement(el){ el.style.display = 'block'; }
function hideElement(el){ el.style.display = 'none'; }

async function initHome(){
  const grid = document.getElementById('cards-grid');
  const loading = document.getElementById('loading');
  const errorEl = document.getElementById('error');

  showElement(loading);
  hideElement(errorEl);

  try {
    const res = await fetch(API_BASE);
    if(!res.ok) throw new Error(`Error HTTP ${res.status}`);
    const data = await res.json();
    const meals = data.meals;
    if(!meals) throw new Error('No se encontraron recetas');

    const items = meals.slice(0, 6);
    grid.innerHTML = '';
    items.forEach(meal => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <div class="card-body">
          <h3 class="card-title">${meal.strMeal}</h3>
          <p class="card-sub">ID: ${meal.idMeal}</p>
        </div>
      `;
      grid.appendChild(card);
    });

    hideElement(loading);
  } catch (err) {
    hideElement(loading);
    errorEl.textContent = `Ocurrió un error cargando la API: ${err.message}`;
    showElement(errorEl);
  }
}

document.addEventListener('DOMContentLoaded', initHome);
