from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = (
    os.getenv("MONGO_URL")
    or os.getenv("MONGO_URI")
    or "mongodb://localhost:27017/"
)

client = MongoClient(MONGO_URL, serverSelectionTimeoutMS=5000)

db = client["password_checker"]

users_collection = db["users"]

reports_collection = db["reports"]

feedback_collection = db["feedback"]

