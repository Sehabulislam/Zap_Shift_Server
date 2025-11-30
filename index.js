const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion } = require("mongodb");

//middleware
app.use(express.json());
app.use(cors());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.cjsthkf.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Hello, This is Zap shift server. Welcome");
});

async function run() {
  try {
    await client.connect();
    const zapShiftDB = client.db("zapShiftDB");
    const parcelsCollection = zapShiftDB.collection("parcels");

    //parcel api
    app.get("/parcels", async (req, res) => { 
        const query = {};
        const {email}= req.query;
        if(email){
          query.senderEmail = email;
        }
        const cursor = parcelsCollection.find(query);
        const result = await cursor.toArray();
        res.send(result)
    });
    app.post("/parcels", async (req, res) => {
      const parcel = req.body;
      const result = await parcelsCollection.insertOne(parcel);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
