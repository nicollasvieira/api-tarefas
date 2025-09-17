import app from './app.js';
import sequelize from './config/database.js';

const PORT = 3000;

sequelize.sync({ force: true }).then(() => {
    console.log("📦 Banco sincronizado!");
    app.listen(PORT, () => {
        console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
    })
})