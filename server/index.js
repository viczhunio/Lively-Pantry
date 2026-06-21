const express = require('express') 
const Database = require('better-sqlite3')
const cors = require('cors')

const app = express() 
const db = new Database('pantry.db')

app.use(cors())
app.use(express.json()) 

db.exec(`
    CREATE TABLE IF NOT EXISTS saved_recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    recipeId TEXT, 
    recipeName TEXT, 
    image TEXT 
    )
`)

app.get('/', (req, res) => {
    res.send('Lively Pantry server is running!')
})

// get all saved recipes 
app.get('/api/cookbook', (req, res) => {
    const recipes = db.prepare('SELECT * FROM saved_recipes').all()
    res.json(recipes)
})

// save a recipe 
app.post('/api/cookbook', (req, res) => {
    const { recipeId, recipeName, image } = req.body
    db.prepare('INSERT INTO saved_recipes (recipeId, recipeName, image) VALUES (?, ?, ?)').run(recipeId, recipeName, image) 
    res.json({ message: 'Recipe saved! '})
})

// delete a recipe 
app.delete('/api/cookbook/:id', (req, res) => {
    db.prepare('DELETE FROM saved_recipes WHERE id = ?').run(req.params.id)
    res.json({ message: 'Recipe removed! '})
})

app.listen(5000, () => {
    console.log('Server running on port 5000')
})


