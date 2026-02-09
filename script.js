const newsContainer = document.getElementById('news-container');
const card = document.getElementById('card');
const one = document.getElementById(one);

const url =
  'https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=10&apikey=8235dc1a05ebba31972d272702d80bd3';
async function generateNews() {
  const news = await fetch(url);
  const data = await news.json();
  newsContainer.innerHTML = '';
  data.articles.forEach((element) => {
    newsContainer.innerHTML += `
         <div class="card" onclick="display(this)" ondblclick="dbClick(this)">
     <div class="author">${element.source.name}</div>
     <img src=${element.image}>
        <div class="title">${element.title}</div>
        <div class="description">${element.description}</div>
      </div>
    `;
  });
}
generateNews();

function display(card) {
  one.append(card);
  one.style.display = 'block';
  newsContainer.style.display = 'none';

}

function dbClick(card) {
  card.querySelector('.author').style.display = 'block';
  card.querySelector('.title').style.display = 'block';
  card.querySelector('.description').style.display = 'none';
  card.querySelector('.content').style.display = 'none';
}

function displayV2(h) {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card) => {
    card.classList.remove('active');
  });

  h.classList.add('active');
}

function displayV3(card) {
  newsContainer.innerHTML = '';
  card.innerHTML = `<img src=${card.querySelector('img')}>
        <div class="title">${card.querySelector('.title')}</div>
        <div class="description">${card.querySelector('.description')}</div>
        <div class="content">${card.querySelector('.content')}</div>`;
}
