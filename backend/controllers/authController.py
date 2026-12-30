import re
from flask import request, jsonify

from models.userModel import users_collection
from models.User import User

from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)


EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


# REGISTER USER

def register_user():

    try:

        data = request.get_json(silent=True) or {}

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        if (
            not isinstance(name, str)
            or not isinstance(email, str)
            or not isinstance(password, str)
        ):

            return jsonify({

                "success": False,
                "message": "All fields required"

            }), 400

        name = name.strip()
        email = email.strip().lower()

        if not name or not email or not password:

            return jsonify({

                "success": False,
                "message": "All fields required"

            }), 400

        if not EMAIL_REGEX.match(email):

            return jsonify({

                "success": False,
                "message": "Invalid email format"

            }), 400

        existing_user = users_collection.find_one({
            "email": {"$regex": f"^{re.escape(email)}$", "$options": "i"}
        })

        if existing_user:

            return jsonify({

                "success": False,
                "message": "Email already exists"

            }), 400

        hashed_password = generate_password_hash(password)

        role = "user"

        # ADMIN EMAIL

        if email == "admin@gmail.com":

            role = "admin"

        user_obj = User(
            name=name,
            email=email,
            password=hashed_password,
            role=role
        )

        users_collection.insert_one(user_obj.to_dict())

        return jsonify({

            "success": True,
            "message": "Registration Successful"

        }), 201

    except Exception as e:

        return jsonify({

            "success": False,
            "message": str(e)

        }), 500


# LOGIN USER

def login_user():

    try:

        data = request.get_json(silent=True) or {}

        email = data.get("email")
        password = data.get("password")

        if not isinstance(email, str) or not isinstance(password, str):

            return jsonify({

                "success": False,
                "message": "Email and Password required"

            }), 400

        email = email.strip().lower()

        if not email or not password:

            return jsonify({

                "success": False,
                "message": "Email and Password required"

            }), 400

        user = users_collection.find_one({
            "email": {"$regex": f"^{re.escape(email)}$", "$options": "i"}
        })

        if not user:

            return jsonify({

                "success": False,
                "message": "Email not found"

            }), 404

        stored_password = user.get("password", "")

        if isinstance(stored_password, bytes):

            stored_password = stored_password.decode("utf-8")

        if not check_password_hash(
            stored_password,
            password
        ):

            return jsonify({

                "success": False,
                "message": "Wrong password"

            }), 401

        return jsonify({

            "success": True,
            "message": "Login Successful",
            "id": str(user["_id"]),
            "name": user.get("name", ""),
            "email": user.get("email", email),
            "role": user.get("role", "user")

        }), 200

    except Exception as e:

        return jsonify({

            "success": False,
            "message": str(e)

        }), 500
