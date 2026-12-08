const { app, BrowserWindow, ipcMain } = require('electron')

app.disableHardwareAcceleration()

let win

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 200,
    height: 250,
    frame: false,        // no window border
    alwaysOnTop: true,
    maximizable: false,    // wont make it huge
    fullscreenable: false,
    show:true,   
    webPreferences: {        // floats above other windows
      nodeIntegration: true,
      contextIsolation: false,
    },
  })
  win.loadFile('index.html')
})
     

// change the window size here
ipcMain.on('resize', (event, width, height) => {
  win.setSize(width, height)
})