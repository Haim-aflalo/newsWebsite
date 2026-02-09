const newsContainer = document.getElementById('news-container');
const card = document.getElementById('card');

const url =
  'https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=10&apikey=7f3818af3ddc02dffa86bc959688992e';

async function generateNews() {
  const news = await fetch(url);
  const data = await news.json();
  newsContainer.innerHTML = '';
  data.articles.forEach((element) => {
    newsContainer.innerHTML += `
     <div class="card">
     <div class="author">${element.source.name}</div>
     <img src=${element.image} alt="pic" height="100">
        <div class="title">${element.title}</div>
        <div class="description">${element.description}</div>
        <div class="content">${element.content}</div>
      </div>
    `;
  });
}
generateNews();
