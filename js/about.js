  const animeInfo = document.querySelector('.anime_Info');

  document.addEventListener('DOMContentLoaded', () => {

      const storedAnime = localStorage.getItem('selectedAnime');

      if (!storedAnime) {
          animeInfo.textContent = 'Данные для аниме не найдены.';
          return;
      }

      const anime = JSON.parse(storedAnime);


      animeInfo.innerHTML = `
      <h1>${anime.name.main}</h1>
      <h2>${anime.name.english || ''}</h2>
      <p><strong>Тип:</strong> ${anime.type.value || anime.type || 'Неизвестно'}</p>
      <p><strong>Год:</strong> ${anime.year}</p>
      <p><strong>Сезон:</strong> ${anime.season.description || anime.season || 'Неизвестно'}</p>
      <img src="https://anilibria.top${anime.poster.src}" alt="Постер" style="max-width:300px; border-radius:10px;">
      <p>${anime.description || 'Описание отсутствует'}</p>
      <button><strong>⭐избранное:</strong>
    `;
  });


