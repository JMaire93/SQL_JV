const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const app = express()
const port = 3000 || process.env.PORT
const Jeu = require('./models/jeu.js')
const ejs = require('ejs')

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))


app.get('/',async (req, res) => {
    try {
        const jeux = await Jeu.findAll()
        res.status(200).json(jeux)
    } catch (error) {
        console.log(error)
    }
})

app.get('/add',async (req, res) => {
    try {
        res.render('addJeu')
    } 
    catch (error) {
        console.log(error)
    }
})

app.post('/add', async (req,res) => {
    try {
        const jeu = {
            "ID": 75,
            "nom": "Hadès",
            "possesseur": "Jean-Mi",
            "console": "PC",
            "prix": 19,
            "nbre_joueurs_max": 1,
            "commentaires": "Absolute"
        }
        console.log(req.body)
        const jeux = Jeu.addOne(req.body)
        res.status(200).redirect('/')
    } catch (error) {
        console.log(error)
    }
})

app.post('/delete', async(req,res) => {
    console.log(req.body)
    try {
        const jeux = Jeu.deleteOne(req.body.nom)
        res.status(200).redirect('/')
    } 
    catch (error) {
        console.log(error)
    }
})
app.get('/delete', async(req,res) => {
    try {
        res.render('deleteJeu')
    } 
    catch (error) {
        console.log(error)
    }
})
app.listen(port, () => {
    console.log('serveur connecté sur port ' + port)
})