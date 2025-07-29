require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const port = process.env.PORT || 5000;
const app = express();

// Middleware
const corsOptions = {
    origin: ["http://localhost:5173", "https://plant-sage-59c7f.web.app"],
    credentials: true,
    optionSuccessStatus: 200,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

const uri = `${process.env.MONGODB_URI}`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

async function run() {
    try {
        // await client.connect();
        console.log("Connected to MongoDB!");
        const database = client.db("PlantSageDB");
        const plantsCollection = database.collection("allPlants");

        // POST API Add Plant
        app.post("/add-plant", async (req, res) => {
            try {
                const plantData = req.body;
                const plantAdd = {
                    ...plantData,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };
                const result = await plantsCollection.insertOne(plantAdd);
                res.status(201).send({
                    success: true,
                    insertedId: result.insertedId,
                    message: "Plant added successfully",
                });
            } catch (error) {
                console.error("Error adding Plant:", error);
                res.status(500).send({
                    success: false,
                    message: "Failed to add plant",
                });
            }
        });

        // GET API for fetching single plant
        app.get("/plant-detail/:id", async (req, res) => {
            const plantId = req.params.id;
            if (!ObjectId.isValid(plantId)) {
                return res.status(400).send({ success: false, message: "Invalid plant id" });
            }
            const filter = { _id: new ObjectId(plantId) };
            try {
                const singlePlant = await plantsCollection.findOne(filter);
                if (!singlePlant) {
                    return res.status(404).send({ success: false, message: "Plant not found" });
                }
                res.status(200).send({
                    success: true,
                    data: singlePlant,
                    message: "Plant retrieved successfully",
                });
            } catch (error) {
                res.status(500).send({
                    success: false,
                    message: "Failed to fetch Plant Data",
                    error: error.message,
                });
            }
        });

        // GET API - Retrieve all plants
        app.get("/all-plants", async (req, res) => {
            try {
                const sortOrder = req.query.sort === "desc" ? -1 : 1;

                const sorting = [
                    // Sort by nextWateringDate
                    {
                        $sort: { nextWateringDate: sortOrder },
                    },
                ];

                // Execute aggregation
                const plants = await plantsCollection.aggregate(sorting).toArray();

                res.status(200).send({
                    success: true,
                    data: plants,
                    message: "Plants retrieved successfully",
                    count: plants.length,
                });
            } catch (error) {
                console.error("Error retrieving plants:", error);
                res.status(500).send({
                    success: false,
                    message: "Failed to retrieve plants",
                });
            }
        });

        // GET API - Retrieve plants by email
        app.get("/my-plants/:email", async (req, res) => {
            try {
                const email = req.params.email;
                if (!email) {
                    return res.status(400).send({ success: false, message: "Email parameter is required" });
                }

                const query = { "addedBy.email": email };
                const options = { sort: { createdAt: -1 } };
                const plants = await plantsCollection.find(query, options).toArray();

                return res.status(200).send({
                    success: true,
                    data: plants,
                    message: "Plants retrieved successfully",
                    count: plants.length,
                });
            } catch (error) {
                console.error("Error fetching plants by email:", error);
                return res.status(500).send({
                    success: false,
                    message: "Failed to fetch plants by email",
                });
            }
        });

        // PUT API - Update a plant by ID
        app.put("/update-plant/:id", async (req, res) => {
            try {
                const plantId = req.params.id;
                if (!ObjectId.isValid(plantId)) {
                    return res.status(400).send({ success: false, message: "Invalid plant id" });
                }

                const updateData = req.body;
                updateData.updatedAt = new Date().toISOString();
                const filter = { _id: new ObjectId(plantId) };
                const update = { $set: updateData };
                const result = await plantsCollection.updateOne(filter, update);

                if (result.matchedCount === 0) {
                    return res.status(404).send({ success: false, message: "Plant not found" });
                }

                return res.status(200).send({
                    success: true,
                    message: "Plant updated successfully",
                });
            } catch (error) {
                console.error("Error updating plant:", error);
                return res.status(500).send({
                    success: false,
                    message: "Failed to update plant",
                });
            }
        });

        // DELETE API - Delete a plant by ID
        app.delete("/delete-plant/:id", async (req, res) => {
            try {
                const plantId = req.params.id;
                if (!ObjectId.isValid(plantId)) {
                    return res.status(400).send({ success: false, message: "Invalid plant id" });
                }

                const filter = { _id: new ObjectId(plantId) };
                const result = await plantsCollection.deleteOne(filter);

                if (result.deletedCount === 0) {
                    return res.status(404).send({ success: false, message: "Plant not found" });
                }

                return res.status(200).send({
                    success: true,
                    message: "Plant deleted successfully",
                });
            } catch (error) {
                console.error("Error deleting plant:", error);
                return res.status(500).send({
                    success: false,
                    message: "Failed to delete plant",
                });
            }
        });
    } finally {
        // Ensures that the client will close when you finish/error
    }
}
run();

// Basic route
app.get("/", (req, res) => {
    res.send("Plant Sage server is running!");
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
