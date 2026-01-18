const form = document.querySelector('#search-form')
const container = document.querySelector('#container')

form.addEventListener('submit', async(e) => {
  e.preventDefault();

  try {
  document.querySelectorAll('img').forEach(img => img.remove())
  document.querySelectorAll('p').forEach(p => p.remove())
  document.querySelectorAll('.cardBook').forEach(card => card.remove())

  const value = form.elements.query.value

  const config = {
    params: {
      q: value
    }
  }
  const reqTV = await axios.get('https://api.tvmaze.com/search/shows', config)
  showIMG(reqTV.data);
  form.elements.query.value = ''
  } catch (error) {
    console.log('Error: ', error);
    alert('Server sedang bermasalah, Coba lagi')
  }
})


const showIMG = (shows) => {
  for(let hasil of shows) {
    if(hasil.show.image) {

      const card = document.createElement('div')
      container.appendChild(card)
      card.classList.add('cardBook')

      const img = document.createElement('img')
      img.src = hasil.show.image.medium
      card.append(img)

      const judul = document.createElement('p')
      judul.append(hasil.show.name)
      card.appendChild(judul)

    }
  }
}