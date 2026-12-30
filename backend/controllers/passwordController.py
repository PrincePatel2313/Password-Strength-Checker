from utils.passwordStrength import password_strength

from database.db import reports_collection
from models.Report import Report


def check_password_logic(password, userId=None):

    result = password_strength(password)

    if userId:

        report_obj = Report(
            userId=str(userId),
            strength=result["strength"],
            score=result["score"]
        )

        reports_collection.insert_one(report_obj.to_dict())

    return result
