import db from "./db.js";

export const avatar = async (req, res)=>{
    console.log(req.file.originalname);
     console.log(req.file.destination);
      console.log(req.file.size);
      const query = await db.query("insert into metadata(ogname, path, size) VALUES($1, $2, $3)",[req.file.originalname, req.file.destination, req.file.size])
      console.log(query.rows)
}