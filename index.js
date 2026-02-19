const express = require('express');
const app = express()
 const PORT = 5000;

// human readable form me convert karta hai
// middleware
app.use(express.json());

let users = [
{id:1, name: 'Afshan', age: 21},
{id:2, name:'Eshaal', age: 18}    
];

// 1st crud operation (get)
app.get('/users', (req, res)=>{
    res.json(users);
})

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id))
    if (!user) return res.status(404).json({message: 'User not found'})
    res.json(user);

})

// 2nd CRUD operation post
app.post('/users', (req, res) => {
   const newUser = {id: users.length + 1,
   name: req.body.name,
   age: req.body.age
   }

   users.push(newUser);
   res.status(201).json(newUser);
});

// 3th CRUD operation PUT/PATCH
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id))
    if (!user) return res.status(404).json({message: 'User not found'})
    user.name = req.body.name || user.name;
    user.age = req.body.age || user.age;
    res.json(user);
})

// 4th CRUD operation delete
app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id))
    res.json({message:'User deleted succefully'});
});

app.listen(PORT, ()=>
    console.log(`Server running on http://localhost:${PORT}`));
