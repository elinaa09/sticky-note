const { app, BrowserWindow, ipcMain } = require('electron')
app.disableHardwareAcceleration()

let win

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 200,
    height: 250,
    frame: false,        // no window border
    alwaysOnTop: true,
    show:true,   
    webPreferences: {        // floats above other windows
      nodeIntegration: true,
      contextIsolation: false,
    },
  })
  win.loadFile('index.html')
  win.webContents.openDevTools({ mode: 'detach' })//this will show why is it not working
  console.log('window created')
})
     

// change the window size here
ipcMain.on('resize', (event, width, height) => {
  win.setSize(width, height)
})