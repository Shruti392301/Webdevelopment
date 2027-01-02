const express = require('express');
const app = express();
const port = 3000;

app.use(express.static("public"))

//middleware 1
app.use((req,res,next)=> {
  console.log('M1')
  next()
})

//middleware 2
app.use((req,res,next)=> {
  console.log('M2')
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('About Page');
});

app.get('/contact', (req, res) => {
  res.send('Contact Page');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});