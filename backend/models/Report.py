class Report:

    def __init__(
        self,
        userId,
        strength,
        score,
        id=None
    ):

        self.id = id
        self.userId = userId
        self.strength = strength
        self.score = score

    def to_dict(self):
        data = {
            "userId": self.userId,
            "strength": self.strength,
            "score": self.score
        }
        if self.id:
            data["_id"] = self.id
        return data

    @staticmethod
    def from_dict(data):
        if not data:
            return None
        _id = str(data.get("_id")) if data.get("_id") else None
        return Report(
            id=_id,
            userId=str(data.get("userId")) if data.get("userId") else None,
            strength=data.get("strength"),
            score=data.get("score")
        )