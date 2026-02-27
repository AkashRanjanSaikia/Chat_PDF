import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from 'dotenv';
dotenv.config();

export async function deleteDocument(fileId) {
  const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
  });

  const index = pinecone.index(process.env.PINECONE_INDEX_NAME);

  await index.deleteAll();

  console.log(`Deleted all vectors for fileId: ${fileId}`);
}

await deleteDocument("file-1772130268792-345331575.pdf");