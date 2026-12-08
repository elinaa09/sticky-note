const { app, BrowserWindow, ipcMain } = require('electron')

app.disableHardwareAcceleration()   // fixes the graphics warning on Linux

let win

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 140,
    height: 160,
    frame: false,        // no window border
    transparent: true,   // see-through background
    alwaysOnTop: true,   // floats above other windows
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  })
  win.loadFile('index.html')
})

// index.js sends "resize" and we change the window size here
ipcMain.on('resize', (event, width, height) => {
  win.setSize(width, height)
})