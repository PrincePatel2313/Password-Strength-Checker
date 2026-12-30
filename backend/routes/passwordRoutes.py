from flask import Blueprint, request, jsonify

from controllers.passwordController import (
    check_password_logic
)

from database.db import reports_collection, users_collection

password_bp = Blueprint(
    "password",
    __name__
)


# CHECK PASSWORD

@password_bp.route(
    "/api/check-password",
    methods=["POST"]
)
def check_password():

    try:

        data = request.get_json(silent=True) or {}

        password = data.get("password")

        userId = data.get("userId")

        if not isinstance(password, str) or not password:

            return jsonify({
                "success": False,
                "message": "Password is required"
            }), 400

        result = check_password_logic(
            password,
            userId
        )

        return jsonify(result), 200

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# DASHBOARD DATA

@password_bp.route(
    "/api/dashboard",
    methods=["GET"]
)
def dashboard_data():

    try:

        total = reports_collection.count_documents({})

        strong = reports_collection.count_documents({
            "strength": "Strong"
        })

        medium = reports_collection.count_documents({
            "strength": "Medium"
        })

        weak = reports_collection.count_documents({
            "strength": "Weak"
        })

        return jsonify({

            "total": total,

            "strong": strong,

            "medium": medium,

            "weak": weak
        }), 200

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# USERS REPORT

@password_bp.route(
    "/api/users-report",
    methods=["GET"]
)
def users_report():

    try:

        users = list(users_collection.find({}, {
            "password": 0
        }))

        reports = list(reports_collection.find())

        final_data = []

        for user in users:

            user_reports = []
            user_id_str = str(user["_id"])

            for report in reports:

                if str(report.get("userId")) == user_id_str:

                    report_copy = dict(report)
                    report_copy["_id"] = str(report_copy["_id"])
                    report_copy["id"] = report_copy["_id"]
                    report_copy["userId"] = str(report_copy.get("userId"))
                    user_reports.append(report_copy)

            final_data.append({

                "id": user_id_str,

                "name": user.get("name", "Unknown User"),

                "email": user.get("email", ""),

                "reports": user_reports
            })

        return jsonify(final_data), 200

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
