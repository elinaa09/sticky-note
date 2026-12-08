const path = require('path')
const fs = require('fs')

const leftPage = document.getElementById('leftPage')
const rightPage = document.getElementById('rightPage')
const PageNum = document.getElementById('pageNum')
const nextBtn = document.getElementById('nextBtn')
const prevBtn = document.getElementById('prevBtn')
const openBtn = document.getElementById('openBtn')
const closeBtn = document.getElementById('closeBtn')
const bigBtn = document.getElementById('bigBtn')
const smallBtn = document.getElementById('smallBtn')

const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))



prevBtn.addEventListener('click', () => {
  if (spread > 0) {
    spread = spread - 1
    showPages()
  }
})

closeBtn.addEventListener('click', () => {
  window.close()
})

showPages()