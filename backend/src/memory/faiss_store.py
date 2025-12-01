import logging
import os
import pickle
from typing import List, Dict, Any, Optional
import numpy as np
import faiss
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_core.documents import Document
from src.config import settings
from src.utils.retry import retry_with_backoff

logger = logging.getLogger(__name__)

class FAISSStore:
    def __init__(self, index_name: str = "codebase_index"):
        self.index_name = index_name
        self.index_path = os.path.join(settings.MEMORY_DIR, f"{index_name}.faiss")
        self.meta_path = os.path.join(settings.MEMORY_DIR, f"{index_name}.meta")
        
        # Initialize Embeddings
        try:
            self.embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
            self.dimension = 384
        except Exception as e:
            logger.warning(f"Could not load sentence-transformers: {e}. Using random embeddings (fallback).")
            self.embeddings = None
            self.dimension = 384

        self.index = None
        self.documents: List[Dict[str, Any]] = []
        
        self.load()
        
        if self.index is None:
            self.index = faiss.IndexFlatL2(self.dimension)

    @retry_with_backoff(retries=2)
    def add_documents(self, docs: List[str], metadatas: List[Dict[str, Any]]):
        if not docs:
            return
            
        if self.embeddings:
            embeddings_list = self.embeddings.embed_documents(docs)
            embeddings = np.array(embeddings_list).astype('float32')
        else:
            embeddings = np.random.rand(len(docs), self.dimension).astype('float32')
            
        if self.index is None:
             self.index = faiss.IndexFlatL2(self.dimension)
             
        self.index.add(embeddings)
        self.documents.extend(metadatas)
        self.save()
        logger.info(f"Added {len(docs)} documents to FAISS store")

    @retry_with_backoff(retries=2)
    def search(self, query: str, k: int = 5) -> List[Dict[str, Any]]:
        if self.index is None or self.index.ntotal == 0:
            return []
        
        if self.embeddings:
            query_embedding = np.array([self.embeddings.embed_query(query)]).astype('float32')
        else:
            query_embedding = np.random.rand(1, self.dimension).astype('float32')
            
        distances, indices = self.index.search(query_embedding, k)
        
        results = []
        if indices.size > 0:
            for idx in indices[0]:
                if idx != -1 and idx < len(self.documents):
                    results.append(self.documents[idx])
        return results

    def save(self):
        if self.index:
            faiss.write_index(self.index, self.index_path)
        with open(self.meta_path, "wb") as f:
            pickle.dump(self.documents, f)

    def load(self):
        if os.path.exists(self.index_path):
            try:
                self.index = faiss.read_index(self.index_path)
            except Exception as e:
                logger.error(f"Failed to load FAISS index: {e}")
                self.index = None
                
        if os.path.exists(self.meta_path):
            try:
                with open(self.meta_path, "rb") as f:
                    self.documents = pickle.load(f)
            except Exception as e:
                logger.error(f"Failed to load metadata: {e}")
                self.documents = []
