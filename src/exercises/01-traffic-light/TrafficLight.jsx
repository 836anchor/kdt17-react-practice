import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  //상태 및 이벤트 함수 작성

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className="light red active"></div>
        <div className="light yellow"></div>
        <div className="light green"></div>
      </div>

      <p className="message">멈추세요!</p>

      <div className="actions">
        <button type="button">신호 변경하기</button>
        <button type="button">초기화</button>
      </div>
    </main>
  );
}

export default TrafficLight;
