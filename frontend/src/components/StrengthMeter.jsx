function StrengthMeter({ result }) {

  const getColor = () => {

    if (result.strength === "Weak") {

      return "#ff4d4d";
    }

    if (result.strength === "Medium") {

      return "#f1c40f";
    }

    return "#00ff99";
  };

  return (

    <div className="strength-box">

      <h2>

        Strength :

        <span
          style={{
            color: getColor(),
            marginLeft: "10px"
          }}
        >

          {result.strength}

        </span>

      </h2>

      <h3>

        Score :

        <span
          style={{
            color: "white"
          }}
        >

          {" "}
          {result.score}/5

        </span>

      </h3>

    </div>
  );
}

export default StrengthMeter;