import os
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

from routes.authRoutes import auth_bp
from routes.passwordRoutes import password_bp
from routes.feedbackRoutes import feedback_bp

load_dotenv()

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key")

# CORS

CORS(
    app,
    resources={
        r"/*": {
            "origins": "*"
        }
    }
)

# ROUTES

app.register_blueprint(auth_bp)

app.register_blueprint(password_bp)

app.register_blueprint(feedback_bp)

# HOME ROUTE

@app.route("/")
def home():

    return "Backend Running Successfully"


# SERVER

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", 5000)),
        debug=True
    )
