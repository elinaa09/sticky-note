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

// save what you type
text.value = localStorage.getItem('note') || ''
text.oninput = () => localStorage.setItem('note', text.value)

// ---------- dragging ----------
let dragging = false
let offsetX = 0
let offsetY = 0

function startDrag(e) {
  dragging = true
  offsetX = e.clientX - widget.offsetLeft
  offsetY = e.clientY - widget.offsetTop
}

document.getElementById('grip').onmousedown = startDrag
document.getElementById('topBar').onmousedown = startDrag

document.onmousemove = (e) => {
  if (dragging) {
    widget.style.left = (e.clientX - offsetX) + 'px'
    widget.style.top = (e.clientY - offsetY) + 'px'
  }
}

document.onmouseup = () => {
  dragging = false
}

document.getElementById('closeZone').ondblclick = () => {
  pageView.classList.add('hidden')
  bookView.classList.remove('hidden')
  setSize(200, 250)
}

