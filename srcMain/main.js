//electron component... to run electron 
//app controls the electron application lifecycle
//browserwindow creates and manages app windows.
const {app, BrowserWindow} = require ('electron'); //modules from electron.
const path= require('path');

//creating a new window with the fucntion below.
function createWindow(){
    const win = new BrowserWindow({
        width: 500,
        height: 500,
        webPreferences: {
      nodeIntegration: true,       // Allows Node.js APIs in the frontend
      contextIsolation: false,    // Ensures CSS/JS can load
      webSecurity: false // Only for development!
    },
    });

    //loading the source file. 
    win.loadFile(path.join(__dirname, 'srcMain', 'main.html'));

    // Add CSP header in development
  win.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': ["default-src 'self'"]
      }
    })
  })
  
    // Open DevTools for debugging (remove in production)
    win.webContents.openDevTools();
}

//checks if the app is ready by calling the function for createWindow. 
app.whenReady().then(createWindow)
//create an app listener

//if the app is exited, it closes. 
app.on('window-all-closed', () => {
    if(process.platform !== 'darwin'/*the platfrom for windows because i am using windows*/) app.quit();
})