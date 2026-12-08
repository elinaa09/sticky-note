let size = 400 

const widget = document.getElementById('widget')
const bookView = document.getElementById('bookView')
const pageView = document.getElementById('pageView')
const text = document.getElementById('text')

function setSize(width, height) {
  widget.style.width = width + 'px'
  widget.style.height = height + 'px'
}

//this here will show the page and make the window bigger when the user clicks
document.getElementById('book').onclick = () => {
  bookView.classList.add('hidden')
  pageView.classList.remove('hidden')
  setSize(size, size)
}

// go back to small book
document.getElementById('closeBtn').onclick = () => {
  bookView.classList.add('hidden')
  pageView.classList.remove('hidden')
  setSize(200, 250)
}

//  B = bigger page, S = smaller page
document.getElementById('bigBtn').onclick = () => {
if (size < 800) size = size + 50
 setSize(size, size)
}

document.getElementById('smallBtn').onclick = () => {
  if (size > 250) size = size - 50
  setSize(size, size)
}

//close the whole app
document.getElementById('quitBtn').onclick = () => window.close()

//save what you type, load it when the app starts
text.value = localStorage.getItem('note') || ''
text.oninput = () => localStorage.setItem('note', text.value)

