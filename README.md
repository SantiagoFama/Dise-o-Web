# 🍤 Recetas Marinas (Proyecto Diseño Web)

Este es un proyecto web desarrollado para la materia Diseño Web. Es un sitio de una sola página (SPA) que muestra una selección de recetas de platos marinos, consumiendo la API pública y gratuita **TheMealDB**.

El sitio presenta los platos destacados de la categoría "Seafood" y cuenta con las siguientes secciones:
* **Inicio:** Galería de platos destacados.
* **Sobre Nosotros:** Información sobre el equipo de desarrollo y las tecnologías utilizadas.
* **Contacto:** Un formulario de contacto.

---

## 👨‍💻 Equipo de Desarrollo

* **Rodrigo Carrizo:** Programador principal y diseñador del sitio.
* **Mateo Juárez:** Asistente en diseño de interfaz y maquetado HTML/CSS.
* **Santiago Famá:** Colaborador en contenido y soporte técnico del proyecto.

---

## 🛠️ Tecnologías Utilizadas

* Diseño responsive con CSS Grid y Mobile First.
* Consumo de API REST con `fetch` de JavaScript asíncrono.
* Manipulación dinámica del DOM.
* Validación de formulario (planificada).

---

## 📖 Documentación de la API: TheMealDB

Este proyecto utiliza la API de **TheMealDB**, una base de datos abierta de recetas de todo el mundo.

**Enlace a la Documentación Oficial:** [**https://www.themealdb.com/api.php**](https://www.themealdb.com/api.php)

La clave de API de prueba para desarrolladores es `1`.

### Endpoint Utilizado en este Proyecto

Para mostrar los platos destacados, se utiliza el endpoint de **filtrado por categoría**:

* **URL:** `https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood`
* **Método:** `GET`
* **Descripción:** Devuelve una lista de todas las recetas que pertenecen a la categoría "Seafood".

#### Datos Utilizados de la Respuesta

El script `app.js` procesa la respuesta JSON y extrae los siguientes campos de cada receta (`meal`):
* `meal.strMeal`: El nombre del plato (Ej: "Seafood fideuà").
* `meal.strMealThumb`: La URL de la imagen en miniatura.
* `meal.idMeal`: El ID único del plato.

### Otros Endpoints Populares (Documentación Completa)

La API completa de TheMealDB permite muchas otras acciones, como:

* **Buscar receta por nombre:**
    `https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata`

* **Buscar detalles completos de una receta por ID:**
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772`

* **Obtener una receta aleatoria:**
    `https://www.themealdb.com/api/json/v1/1/random.php`

* **Listar todas las categorías:**
    `https://www.themealdb.com/api/json/v1/1/categories.php`
