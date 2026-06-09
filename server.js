const express=require('express');
const app=express();
const path=require('path');
const PORT=3000;

const app_no = process.env.APP_NAME;

app.use("/static", express.static(path.join(__dirname, 'static')));

app.get('/', (req, res) => {
    console.log('Request received from ' + app_no);
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.use(express.static(path.join(__dirname)));
app.listen(PORT,()=>{
    console.log('Server is running on port '+PORT+' for app '+app_no);
});

