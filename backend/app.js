import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import upload from './utility/multer.js';
import { indexing , getAns } from './utility/vectorEmbedings.js' 

const app = express();
app.use(cors());
app.use(express.json());

app.get("/",(req , res)=>{
    res.send("hii home page");
})
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    console.log("File received:", req.file.path);
    
    // Use filename as a unique fileId for Pinecone records
    const fileId = req.file.filename;

    // Await indexing to ensure embeddings are saved before responding
    await indexing(req.file.path, fileId);

    // Delete the file after processing to save space
    await fs.unlink(req.file.path);


    res.json({
      status: "success",
      message: "Document processed and embeddings saved to Pinecone",
      fileId: fileId,
      file: req.file.filename
    });

  } catch (error) {
    console.error("Processing failed:", error);
    res.status(500).json({ 
      error: "Processing failed", 
      details: error.message 
    });
  }
});

app.post("/chat", async (req, res) => {
  const { question, fileId } = req.body;
  try {
    const answer = await getAns(question, fileId);
    console.log(answer);
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate answer" });
  }
});



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});