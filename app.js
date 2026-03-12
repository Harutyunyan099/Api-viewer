// function b(url){
//     fetch(url)
//     .then(res => res.json())
//     .then(console.log)
// }

// const form = document.querySelector('form')
// form.addEventListener('submit', (e) => {
//     e.preventDefault()
//     const input = form.querySelector('input');
//     b(input.value)
// })


let currentPage = 1;
const limit = 5;
let allData = [];

const loader = document.querySelector('.loader');
const errorText = document.querySelector('.error');

function b(url){
  showLoader();
  hideError();

  fetch(url)
    .then(res => {
      if(!res.ok) throw new Error("Invalid URL or server error");
      return res.json();
    })
    .then(data => {
      allData = Array.isArray(data) ? data : [data];
      currentPage = 1;
      render();
    })
    .catch(err => showError(err.message))
    .finally(() => hideLoader());
}

function formatValue(value){
  if(typeof value === 'object'){
    return JSON.stringify(value, null, 2);
  }
  return value;
}

function render(){
  const container = document.querySelector('.results');
  container.innerHTML = '';

  const start = (currentPage - 1) * limit;
  const paginated = allData.slice(start, start + limit);

  paginated.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');

    let content = '';
    for(let key in item){
      content += `<p><strong>${key}:</strong> ${formatValue(item[key])}</p>`;
    }

    card.innerHTML = content;
    container.appendChild(card);
  });
}


function showLoader(){ loader.classList.remove('hidden'); }
function hideLoader(){ loader.classList.add('hidden'); }

function showError(msg){
  errorText.textContent = msg;
  errorText.classList.remove('hidden');
}
function hideError(){ errorText.classList.add('hidden'); }

document.getElementById('next').onclick = () => {
  if(currentPage * limit < allData.length){
    currentPage++;
    render();
  }
}

document.getElementById('prev').onclick = () => {
  if(currentPage > 1){
    currentPage--;
    render();
  }
}

const form = document.querySelector('.form-api');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = form.querySelector('input');
  b(input.value);
});