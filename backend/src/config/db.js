const mongoose = require('mongoose');

const conectarBD = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado ao MongoDB com sucesso! 🎉");
    } catch (erro) {
        
        console.log("⚠️ MongoDB local não iniciado. Usando dados simulados da memória.");
    }
};

module.exports = conectarBD;