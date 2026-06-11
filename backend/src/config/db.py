import os
import logging
from motor.motor_asyncio import AsyncIOMotorClient

logger = logging.getLogger("db")

client = None
db = None

async def connect_db():
    global client, db
    mongo_uri = os.getenv("MONGO_URI")
    if not mongo_uri:
        logger.error("MONGO_URI not found in environment variables")
        raise RuntimeError("MONGO_URI not set")
    try:
        client = AsyncIOMotorClient(mongo_uri)
        db = client.get_default_database()
        logger.info(f"Connected to MongoDB database: {db.name}")
        print("Connected to MongoDB")
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {e}")
        print(f"Error connecting to MongoDB: {e}")
        raise e

async def close_db():
    global client
    if client:
        client.close()
        logger.info("MongoDB connection closed")
        print("MongoDB connection closed")

def get_db():
    global db
    if db is None:
        raise RuntimeError("Database not initialized. Call connect_db() first.")
    return db
