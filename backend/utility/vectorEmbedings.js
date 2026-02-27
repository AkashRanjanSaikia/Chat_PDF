import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Pinecone } from "@pinecone-database/pinecone";

export async function indexing(path, fileId) {
  // 1️⃣ Load PDF
  const loader = new PDFLoader(path);
  const rawDocs = await loader.load();

  // 2️⃣ Split into chunks
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  const chunkedDocs = await splitter.splitDocuments(rawDocs);
  console.log(`Total chunks for ${fileId}:`, chunkedDocs.length);

  // 3️⃣ Gemini embedding client
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

  // 4️⃣ Pinecone setup
  const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
  });

  const index = pinecone.index(process.env.PINECONE_INDEX_NAME);

  // 5️⃣ Generate embeddings + prepare records
  const records = [];

  for (let i = 0; i < chunkedDocs.length; i++) {
    const chunk = chunkedDocs[i];

    const embeddingResponse = await genAI
      .getGenerativeModel({ model: "gemini-embedding-001" })
      .embedContent(chunk.pageContent);

    const embedding = embeddingResponse.embedding.values;

    records.push({
      id: `${fileId}-chunk-${i}`,
      values: embedding,
      metadata: {
        text: chunk.pageContent,
        page: chunk.metadata?.loc?.pageNumber || 0,
        fileId: fileId
      },
    });

    console.log(`[${fileId}] Embedded chunk ${i + 1}/${chunkedDocs.length}`);
  }


  // 6️⃣ Batch upsert (recommended)
  const batchSize = 100;
  for (let i = 0; i < records.length; i += batchSize) {
    const batch = records.slice(i, i + batchSize);

    await index.upsert({
      records: batch,
    });

    console.log(`Upserted batch ${i / batchSize + 1}`);
  }

  console.log("All chunks embedded and uploaded to Pinecone.");
}

export async function getAns(message, fileId) {
  // 1️⃣ Gemini client
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

  const embeddingModel = genAI.getGenerativeModel({
    model: "gemini-embedding-001",
  });

  // 2️⃣ Embed user question
  const embeddingResponse = await embeddingModel.embedContent(message);
  const queryEmbedding = embeddingResponse.embedding.values;

  // 3️⃣ Pinecone query
  const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
  });

  const index = pinecone.index(process.env.PINECONE_INDEX_NAME);

  const queryResponse = await index.query({
    vector: queryEmbedding,
    topK: 5,
    includeMetadata: true,
    filter: {
      fileId: { $eq: fileId }, // restrict to this PDF
    },
  });

  const matches = queryResponse.matches;

  if (!matches || matches.length === 0) {
    return "No relevant information found in the document.";
  }

  // 4️⃣ Build context from retrieved chunks
  const context = matches
    .map((match) => match.metadata.text)
    .join("\n\n");

  // 5️⃣ Generate final answer using Gemini
  const chatModel = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are a helpful assistant.
Answer the question ONLY using the context below.
If the answer is not in the context, say you don't know.

Context:
${context}

Question:
${message}
`;

  const result = await chatModel.generateContent(prompt);
  const response = result.response.text();

  return response;
}
