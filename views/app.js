const require=require('express')
const app=express();
const port=5000;
app.get('/',(req,res)=>{
    res.send('Hello world');
});

app.get('/projects',(req,res)=>{
    res.send('This is projects page');
});
app.get('/projects/new',(req,res)=>{
    res.send('This is new projects page');
});
app.post('/projects',(req,res)=>{
    res.send('This is post request for projects page');
});
app.get('/projects/:id',(req,res)=>{
    res.send(`This is project with id ${req.params.id}`);
});
app.get('/projects/:id/edit',(req,res)=>{
    res.send(`This is edit page for project with id ${req.params.id}`);
});
app.put('/projects/:id',(req,res)=>{
    res.send(`This is put request for project with id ${req.params.id}`);
});
app.delete('/projects/:id',(req,res)=>{
    res.send(`This is delete request for project with id ${req.params.id}`);
});            
app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`);
});