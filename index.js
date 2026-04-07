const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 5000 ;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

app.use (cors({origin:["http://localhost:5173","https://crafters-oasis.web.app"]})) 
app.use(cors());
app.use(express.json());




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.jm4qbuh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();
    const craftCollection = client.db('craftDB').collection('crafts');
    const allCraftCollection = client.db('allCraftDB').collection('allCrafts');

    app.get('/crafts', async(req, res)=>{
        const cursor = craftCollection.find();
        const result = await cursor.toArray();
        res.send(result)
    })
    app.get('/crafts/:id', async(req, res) => {
        const id = req.params.id;
        const query = {_id: new ObjectId(id)}
        const result = await craftCollection.findOne(query);
        res.send(result);
    })

    app.post('/addMyCraft', async (req, res) => {
      const addedCraft = req.body;
      console.log(addedCraft);
      const result = await allCraftCollection.insertOne(addedCraft);
      res.send(result);
  })

  app.get('/allCrafts', async(req, res)=>{
    const cursor = allCraftCollection.find();
    const result = await cursor.toArray();
    res.send(result);
  })

  app.get('/allCrafts/:id', async(req, res) => {
    const id = req.params.id;
    const query = {_id: new ObjectId(id)}
    const result = await allCraftCollection.findOne(query);
    res.send(result);
})

app.put('/allCrafts/:id', async(req, res) => {
  const id = req.params.id;
  const filter = {_id: new ObjectId(id)}
  const options = { upsert: true };
  const updatedCraft = req.body;

  const craft = {
      $set: {
           item_name: updatedCraft. item_name, 
          subcategory_Name: updatedCraft.subcategory_Name, 
          shortDescription: updatedCraft.shortDescription, 
          price: updatedCraft.price, 
          rating: updatedCraft.rating, 
          customization: updatedCraft.customization, 
          processing_time: updatedCraft.processing_time,
          stockStatus: updatedCraft.stockStatus,
          name: updatedCraft.name,
          email: updatedCraft.email,
          photo: updatedCraft.photo
      }
  }

  const result = await allCraftCollection.updateOne(filter, craft, options);
  res.send(result);
})

app.delete('/allCrafts/:id', async (req, res) => {
  const id = req.params.id;
  const query = { _id: new ObjectId(id) }
  const result = await allCraftCollection.deleteOne(query);
  res.send(result);
})

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send('Crafter oasis server is running')
})

app.listen(port, () => {
    console.log(`Crafter oasis server is running on port: ${port}`)
});