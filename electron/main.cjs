const {app,BrowserWindow,shell}=require("electron");
const path=require("path");
function createWindow(){const window=new BrowserWindow({width:1440,height:900,minWidth:900,minHeight:650,webPreferences:{contextIsolation:true,sandbox:true}});window.loadURL(process.env.AEGIS_WEB_URL||"http://localhost:3000");window.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return {action:"deny"}})}
app.whenReady().then(createWindow);app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()});
