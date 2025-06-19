require('dotenv').config();
const express = require('express');
const { MongoClient, ServerApiVersion, GridFSBucket, ObjectId } = require('mongodb');
const cors = require('cors');

const app=express();
const port =process.env.PORT || 3000


app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.b5csq0d.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
// const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.b5csq0d.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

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
    const hobbyCreatGroup=client.db("hobbyDB").collection('creatGroup')

    app.post('/groups', async (req, res) => {
  try {
    const group = req.body;
    console.log(group)
    const result = await hobbyCreatGroup.insertOne(group);
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: 'Failed to create group' });
  }



});



app.get('/allgroups',async(req,res)=>{
     try{
        const cursor=hobbyCreatGroup.find();
        const result=await cursor.toArray();
         res.status(200).send(result);
     }
     catch{
         res.status(500).send({ message: 'Failed to create group' });
     }
})

app.get('/allgroups/:id',async(req,res)=>{
    const id=req.params.id;
    const query={_id: new ObjectId(id)};
    const result= await hobbyCreatGroup.findOne(query);
    res.send(result);

})

// GET /groups?email=user@example.com
app.get('/groups', async (req, res) => {
  const email = req.query.email;
  const query = email ? { email } : {};
  const groups = await hobbyCreatGroup.find(query).toArray();
  res.send(groups);
});

app.put('/allgroups/:id',async(req,res)=>{
     const id=req.params.id;
     const filter={_id: new ObjectId(id)};
     const updatedGroups=req.body;
     const updateDoc={
         $set: updatedGroups
     }
   const result=await hobbyCreatGroup.updateOne(filter,updateDoc)
   res.send(result)
})
// DELETE /groups/:id
app.delete('/groups/:id', async (req, res) => {
  const id = req.params.id;
  const result = await hobbyCreatGroup.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});



    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);




app.get('/',(req,res)=>{
    res.send('HobbyServer is ready')
})




app.listen(port,()=>{
     console.log(`hobbyserver is running  ${port}`)
})