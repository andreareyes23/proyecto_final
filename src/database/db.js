import mongoose from "mongoose";

const conectarBD = async()=> {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.info("Conexión con la base de datos exitosa");
  } catch (error) {
    console.error(error);
  }
};

conectarBD(); //ejecutamos la conexión de la BD
