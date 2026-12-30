class User:

    def __init__(
        self,
        name,
        email,
        password,
        role,
        id=None
    ):

        self.id = id
        self.name = name
        self.email = email
        self.password = password
        self.role = role

    def to_dict(self):
        data = {
            "name": self.name,
            "email": self.email,
            "password": self.password,
            "role": self.role
        }
        if self.id:
            data["_id"] = self.id
        return data

    @staticmethod
    def from_dict(data):
        if not data:
            return None
        # Convert _id to string representation for standard id
        _id = str(data.get("_id")) if data.get("_id") else None
        return User(
            id=_id,
            name=data.get("name"),
            email=data.get("email"),
            password=data.get("password"),
            role=data.get("role")
        )