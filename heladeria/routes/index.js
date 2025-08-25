var express = require('express');
var router = express.Router();
const {MongoClient} = require('mongodb');

const uri = "mongodb+srv://homp89:WUzHk9EpIf0p8pr8@cluster0.rz8edix.mongodb.net/";
 

const client = new MongoClient(uri);

let conn;
try {
    // Connect to the MongoDB cluster
    conn = await client.connect();

    //console.log("Se conecto a MongoDB");
 
} catch (e) {
    console.error(e);
} finally {
    await client.close();
}
let db = conn.db("sample_training");

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Hector' });
});

router.get("/latest", async (req, res) => {
  let collection = await db.collection("Testeando/Collection_test");
  let results = await collection.find({})
    .limit(50)
    .toArray();
  res.send(results).status(200);
});

router.get('/GETrequest', function(req, res, next) {
  res.send("GET request recibido en /GETrequest");
});

router.post('/POST',(req,res) => {
  res.send("POST request recibido")
});

router.put('/put',(req,res) => {
  res.send("PUT request recibido en /put")
});

module.exports = router;
//export default db;
