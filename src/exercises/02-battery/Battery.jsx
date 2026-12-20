import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  // State 및 Ref 선언
  // 이벤트 핸들러 작성
  const [energy, setEnergy] = useState(40);
  const chargeCount = useRef(0);
  const lastChargeEnergy = useRef(null);
  const [powerOn, setPowerOn] = useState(false);
  const timerId = useRef(null);

  const useEnergy = () => {
    if (energy <= 0) return;

    const nextEnergy = Math.max(0, energy - 10);

    setHistory((prev) => [
      ...prev,
      `사용 ${energy}%에서 ${nextEnergy}%로 감소`,
    ]);

    setEnergy(nextEnergy);
  };

  const chargeEnergy = () => {
    if (energy >= 100) return;

    const nextEnergy = Math.min(100, energy + 10);

    lastChargeEnergy.current = energy;
    chargeCount.current += 1;

    setHistory((prev) => [
      ...prev,
      `충전 ${energy}%에서 ${nextEnergy}%로 증가`,
    ]);

    setEnergy(nextEnergy);
  };

  const resetEnergy = () => {
    clearInterval(timerId.current);
    timerId.current = null;

    setEnergy(40);
    chargeCount.current = 0;
    lastChargeEnergy.current = null;
    setHistory([]);
    setPowerOn(false);
  };

  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const toggleHistory = () => {
    setShowHistory((prev) => !prev);
  };

  const energyColor = energy <= 20 ? "red" : energy <= 50 ? "yellow" : "green";
  const energyMessage =
    energy === 0
      ? "배터리가 방전되었습니다."
      : energy <= 20
        ? "배터리가 부족합니다."
        : energy <= 50
          ? "배터리 충전이 필요합니다."
          : energy < 100
            ? "배터리 사용 가능"
            : "충전이 완료되었습니다!";

  const buttonPower = () => {
    if (powerOn) {
      clearInterval(timerId.current);
      timerId.current = null;
      setPowerOn(false);
      return;
    }

    if (energy === 0 || timerId.current !== null) return;

    setPowerOn(true);

    timerId.current = setInterval(() => {
      setEnergy((prev) => {
        const nextEnergy = Math.max(0, prev - 10);

        if (nextEnergy === 0) {
          clearInterval(timerId.current);
          timerId.current = null;
          setPowerOn(false);
        }

        return nextEnergy;
      });

      setHistory((prev) => {
        const currentEnergy = energy;
        const nextEnergy = Math.max(0, currentEnergy - 10);

        return [
          ...prev,
          `자동 방전 ${currentEnergy}%에서 ${nextEnergy}%로 감소`,
        ];
      });
    }, 10000);
  };

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{energy}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${energyColor}`}>
                {Array.from({ length: 10 }, (_, index) => (
                  <span
                    key={index}
                    className={`cell ${index < energy / 10 ? "active" : ""}`}
                  ></span>
                ))}
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p className={`battery-message ${energyColor}`} aria-live="polite">
            {energyMessage}
          </p>
        </section>
        <div className="battery-actions">
          <button type="button" className="btn-use" onClick={useEnergy}>
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button type="button" className="btn-charge" onClick={chargeEnergy}>
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={toggleHistory}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={resetEnergy}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>

        <button
          type="button"
          className="power"
          onClick={buttonPower}
          aria-pressed={powerOn}
        >
          {powerOn ? "전원 끄기" : "전원 켜기"}
        </button>

        {showHistory && (
          <section className="record">
            <strong>누적 충전 {chargeCount.current}회</strong>
            {lastChargeEnergy.current !== null && (
              <p>마지막 충전 직전 {lastChargeEnergy.current}%</p>
            )}
            <ol>
              {history.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}

export default Battery;
