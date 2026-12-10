const { ipcRenderer } = require('electron')

let size = 400 

const bookView = document.getElementById('bookView')
const pageView = document.getElementById('pageView')
const text = document.getElementById('text')

//this here will show the page and make the window bigger when the user clicks
document.getElementById('book').onclick = () => {
  bookView.classList.add('hidden')
  pageView.classList.remove('hidden')
  ipcRenderer.send('resize', size, size)
}

// go back to small book
// go back to the small book
function goBackToBook() {
  pageView.classList.add('hidden')
  bookView.classList.remove('hidden')
  ipcRenderer.send('resize', 200, 250)
}

document.getElementById('closeBtn').onclick = goBackToBook
document.getElementById('closeZone').ondblclick = goBackToBook

//  B = bigger page, S = smaller page
document.getElementById('bigBtn').onclick = () => {
if (size < 800) size = size + 50
ipcRenderer.send('resize', size, size)
}

document.getElementById('smallBtn').onclick = () => {
  if (size > 250) size = size - 50
  ipcRenderer.send('resize', size, size)
}

//close the whole app
document.getElementById('quitBtn').onclick = () => window.close()

//save what you type, load it when the app starts
text.value = localStorage.getItem('note') || ''
text.oninput = () => localStorage.setItem('note', text.value)

