const connectDB = require('../connectDB.js')

module.exports = class Jeu {
    static async findAll() {
        let db = await connectDB.connectDB()
        let [result] = await db.execute("SELECT * FROM jeux_video")
        return result
    } 

    static async addOne(jeu) {
        let db = await connectDB.connectDB()
        await db.execute(`INSERT INTO jeux_video(ID, nom, possesseur, console, prix, nbre_joueurs_max, commentaires) VALUES('${jeu.ID}', '${jeu.nom}', '${jeu.possesseur}', '${jeu.console}', '${jeu.prix}', '${jeu.nbre_joueurs_max}', '${jeu.commentaires}')`)
        console.log(jeu + ' bien ajouté à la BDD MySQL !')
    }

    static async deleteOne(jeu) {
        console.log(jeu)
        let db = await connectDB.connectDB()
        await db.execute(`DELETE FROM jeux_video WHERE nom = '${jeu}'`)
    }
}