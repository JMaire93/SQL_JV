const db = require('mysql2/promise')

const config = ({
    "host": process.env.HOST,
    "user": process.env.USER,
    // "password": process.env.PASSWORD,
    "database": process.env.DATABASE
})

exports.connectDB = async function() {
    try {
        const jv =db.createConnection(config)
        console.log('database bien connectée !')
        return jv
    } catch (error) {
        console.log(error)
    } 
}