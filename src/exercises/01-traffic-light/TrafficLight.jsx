import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  //상태 및 이벤트 함수 작성
  const [light, setLight] = useState("red");

  const changeLight = () => {
    setLight((prev) => {
      if (prev === "red") return "yellow";
      if (prev === "yellow") return "green";
      return "red";
    });
  };

  const resetLight = () => {
    setLight("red");
  };

  const backLight = () => {
    setLight((prev) => {
      if (prev === "red") return "green";
      if (prev === "green") return "yellow";
      return "red";
    });
  };

  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  return (
    <main className={`traffic-app ${light}`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${light === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${light === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${light === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className={`message ${light}`}>{messages[light]}</p>

      <div className="actions">
        <button type="button" onClick={changeLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={resetLight}>
          초기화
        </button>
        <button type="button" onClick={backLight}>
          이전 신호로 돌아가기
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
