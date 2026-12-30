from flask import Blueprint

from controllers.authController import (
    register_user,
    login_user
)

auth_bp = Blueprint(
    "auth",
    __name__
)


@auth_bp.route(
    "/api/register",
    methods=["POST"]
)
def register():

    return register_user()


@auth_bp.route(
    "/api/login",
    methods=["POST"]
)
def login():

    return login_user()