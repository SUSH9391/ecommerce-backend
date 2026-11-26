import "dotenv/config";
import app from "./app.js";
import {env} from "./config/env.js";
import {db} from "../prisma/db.js";

const PORT = env.PORT;
const startServer = async () => {
    await db.connect();
    app.listen(PORT, ()=>{
        console.log(`App running at http://localhost:${PORT}`);

    })
}
startServer();