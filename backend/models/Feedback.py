class Feedback:

    def __init__(
        self,
        name,
        email,
        message,
        id=None
    ):

        self.id = id
        self.name = name
        self.email = email
        self.message = message

    def to_dict(self):
        data = {
            "name": self.name,
            "email": self.email,
            "message": self.message
        }
        if self.id:
            data["_id"] = self.id
        return data

    @staticmethod
    def from_dict(data):
        if not data:
            return None
        _id = str(data.get("_id")) if data.get("_id") else None
        return Feedback(
            id=_id,
            name=data.get("name"),
            email=data.get("email"),
            message=data.get("message")
        )