from flask import Blueprint, jsonify
from bson.objectid import ObjectId
from bson.errors import InvalidId

from database.db import feedback_collection
from models.Feedback import Feedback

from controllers.feedbackController import (
    submit_feedback
)

feedback_bp = Blueprint(
    "feedback",
    __name__
)


@feedback_bp.route(
    "/api/feedback",
    methods=["POST"]
)
def feedback():

    return submit_feedback()


@feedback_bp.route(
    "/api/all-feedbacks",
    methods=["GET"]
)
def get_feedbacks():

    try:

        feedbacks_cursor = list(
            feedback_collection.find()
        )
        feedbacks_list = []

        for doc in feedbacks_cursor:
            fb = Feedback.from_dict(doc)

            feedbacks_list.append({
                "id": fb.id,
                "_id": fb.id,
                "name": fb.name if fb.name else "Unknown User",
                "email": fb.email if fb.email else "Unknown Email",
                "message": fb.message
            })

        return jsonify(feedbacks_list), 200

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


@feedback_bp.route(
    "/api/delete-feedback/<id>",
    methods=["DELETE"]
)
def delete_feedback(id):

    try:

        try:
            object_id = ObjectId(id)
        except (InvalidId, TypeError):
            return jsonify({
                "success": False,
                "message": "Invalid feedback ID"
            }), 400

        result = feedback_collection.delete_one({
            "_id": object_id
        })

        if result.deleted_count == 0:
            return jsonify({
                "success": False,
                "message": "Feedback not found"
            }), 404

        return jsonify({
            "success": True,
            "message": "Feedback deleted"
        }), 200

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
