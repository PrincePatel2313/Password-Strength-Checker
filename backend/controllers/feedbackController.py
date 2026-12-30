from flask import request, jsonify
from bson.objectid import ObjectId
from bson.errors import InvalidId

from database.db import feedback_collection, users_collection
from models.Feedback import Feedback


def submit_feedback():

    try:

        data = request.get_json(silent=True) or {}

        userId = data.get("userId")
        message = data.get("message")

        if not isinstance(userId, str) or not userId.strip():
            return jsonify({
                "success": False,
                "message": "User ID and message are required"
            }), 400

        if not isinstance(message, str) or not message.strip():
            return jsonify({
                "success": False,
                "message": "User ID and message are required"
            }), 400

        try:
            object_id = ObjectId(userId.strip())
        except (InvalidId, TypeError):
            return jsonify({
                "success": False,
                "message": "Invalid user ID"
            }), 400

        user_doc = users_collection.find_one({"_id": object_id})
        if not user_doc:
            return jsonify({
                "success": False,
                "message": "User not found"
            }), 404

        feedback_obj = Feedback(
            name=user_doc.get("name"),
            email=user_doc.get("email"),
            message=message.strip()
        )

        result = feedback_collection.insert_one(
            feedback_obj.to_dict()
        )

        return jsonify({
            "success": True,
            "id": str(result.inserted_id),
            "message": "Feedback submitted successfully"
        }), 201

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
