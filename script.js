const newsContainer = document.getElementById('news-container');
const card = document.getElementById('card');
let data;
const url =
  'https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=10&apikey=8235dc1a05ebba31972d272702d80bd3';

async function generateNews() {
  if (JSON.parse(localStorage.getItem('news')).length !== 0) {
    data = JSON.parse(localStorage.getItem('news'));
  } else {
    const response = await fetch(url);
    data = await response.json();
    localStorage.setItem('news', JSON.stringify(data));
  }
  data.articles.forEach((element) => {
    newsContainer.innerHTML += `
         <div class="card" id=${element.id} onclick="display('${element.id}')" ondblclick="dbClick(this)">
     <div class="author">${element.source.name}</div>
     <img src=${element.image}>
        <div class="title">${element.title}</div>
      </div>
    `;
  });
}
generateNews();

function display(id) {
  console.log(data.articles);
  const card = data.articles.find((element) => element.id === id);
  console.log(card);
  newsContainer.innerHTML = '';
  const newDiv = document.createElement('div');
  newDiv.innerHTML = `<img src=${card.image}>
        <div class="title">${card.title}</div>
        <div class="description">${card.description}</div>
        <div class="content">${card.content}</div>`;
  newsContainer.append(newDiv);
}

function goHome() {
  newsContainer.innerHTML = '';
  generateNews();
}
