from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/")

client = MongoClient(MONGO_URL)

db = client["password_checker"]

users_collection = db["users"]

reports_collection = db["reports"]

feedback_collection = db["feedback"]
