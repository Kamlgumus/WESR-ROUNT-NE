const {app,BrowserWindow}=require("electron");
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1100,height:760,backgroundColor:"#07041a",autoHideMenuBar:true,title:"Wesr Routine"});
 w.loadURL("https://claude.ai/artifact/R2J3Har6fFQG4UNsvtgYGE");
});
app.on("window-all-closed",()=>app.quit());
