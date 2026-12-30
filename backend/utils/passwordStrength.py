import re


def password_strength(password):

    if not isinstance(password, str) or not password:
        return {
            "strength": "Weak",
            "score": 0,
            "suggestions": ["Enter a valid password"]
        }

    score = 0

    suggestions = []

    if len(password) >= 8:

        score += 1

    else:

        suggestions.append(
            "Use at least 8 characters"
        )

    if re.search(r"[A-Z]", password):

        score += 1

    else:

        suggestions.append(
            "Add uppercase letter"
        )

    if re.search(r"[a-z]", password):

        score += 1

    else:

        suggestions.append(
            "Add lowercase letter"
        )

    if re.search(r"[0-9]", password):

        score += 1

    else:

        suggestions.append(
            "Add number"
        )

    if re.search(r"[^A-Za-z0-9\s]", password):

        score += 1

    else:

        suggestions.append(
            "Add special character"
        )

    if score <= 2:

        strength = "Weak"

    elif score <= 4:

        strength = "Medium"

    else:

        strength = "Strong"

    return {

        "strength": strength,
        "score": score,
        "suggestions": suggestions
    }
