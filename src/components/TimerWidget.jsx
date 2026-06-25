import React, { useState, useEffect, useRef } from "react";

const TimerWidget = () => {
  // Input settings state
  const [setHours, setSetHours] = useState(0);
  const [setMinutes, setSetMinutes] = useState(0);
  const [setSeconds, setSetSeconds] = useState(0);

  // Active countdown state
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [initialSeconds, setInitialSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isAlertActive, setIsAlertActive] = useState(false);

  const timerRef = useRef(null);
  const audioContextRef = useRef(null);

  // Clean up timer interval on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer countdown hook
  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            triggerAlert();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, totalSeconds]);

  // Sound buzzer using Web Audio API (no external file needed)
  const playBuzzer = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      
      // Tone 1
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);

      // Tone 2 (slight delay)
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(880, ctx.currentTime);
        gain2.gain.setValueAtTime(0.15, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.4);
      }, 200);

    } catch (e) {
      console.warn("Audio Context not supported or allowed yet", e);
    }
  };

  const triggerAlert = () => {
    setIsAlertActive(true);
    playBuzzer();
    const interval = setInterval(playBuzzer, 800);
    setTimeout(() => {
      clearInterval(interval);
      setIsAlertActive(false);
    }, 4000); // Alert flashes and plays beep for 4 seconds
  };

  const handleStartPause = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      if (totalSeconds === 0) {
        const total = setHours * 3600 + setMinutes * 60 + setSeconds;
        if (total > 0) {
          setTotalSeconds(total);
          setInitialSeconds(total);
          setIsRunning(true);
          setIsAlertActive(false);
        }
      } else {
        setIsRunning(true);
      }
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
    setInitialSeconds(0);
    setIsAlertActive(false);
  };

  const incrementValue = (type, max) => {
    if (isRunning) return;
    if (type === "h") setSetHours((h) => (h < 23 ? h + 1 : 0));
    if (type === "m") setSetMinutes((m) => (m < 59 ? m + 1 : 0));
    if (type === "s") setSetSeconds((s) => (s < 59 ? s + 1 : 0));
  };

  const decrementValue = (type) => {
    if (isRunning) return;
    if (type === "h") setSetHours((h) => (h > 0 ? h - 1 : 23));
    if (type === "m") setSetMinutes((m) => (m > 0 ? m - 1 : 59));
    if (type === "s") setSetSeconds((s) => (s > 0 ? s - 1 : 59));
  };

  // Convert totalSeconds to display text
  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Circular progress math
  const radius = 42;
  const stroke = 5;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    initialSeconds > 0
      ? circumference - (totalSeconds / initialSeconds) * circumference
      : circumference;

  const displayTime = totalSeconds > 0 ? formatTime(totalSeconds) : formatTime(setHours * 3600 + setMinutes * 60 + setSeconds);

  return (
    <div className={`widget-card widget-timer ${isAlertActive ? "alert-flash" : ""}`}>
      <div className="timer-content-wrapper">
        {/* Left Side: Circular Visualizer */}
        <div className="timer-visual-pane">
          <div className="timer-circle-container">
            <svg height={radius * 2} width={radius * 2} className="timer-svg">
              <circle
                stroke="#191B22"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke={isAlertActive ? "#FF3333" : "#FF6A6A"} // Accent color for progress
                fill="transparent"
                strokeWidth={stroke + 0.5}
                strokeDasharray={circumference + " " + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
            </svg>
            <div className={`timer-digital-display ${isAlertActive ? "alert-text" : ""}`}>
              {isAlertActive ? "Time's Up" : displayTime}
            </div>
          </div>
        </div>

        {/* Right Side: Setup Controls */}
        <div className="timer-controls-pane">
          <div className="timer-settings">
            {/* Hours */}
            <div className="timer-settings-col">
              <span className="timer-settings-label">Hours</span>
              <button onClick={() => incrementValue("h")} disabled={isRunning} className="timer-arrow-btn">▲</button>
              <span className="timer-settings-value">{setHours.toString().padStart(2, "0")}</span>
              <button onClick={() => decrementValue("h")} disabled={isRunning} className="timer-arrow-btn">▼</button>
            </div>
            
            <span className="timer-colon-divider">:</span>

            {/* Minutes */}
            <div className="timer-settings-col">
              <span className="timer-settings-label">Minutes</span>
              <button onClick={() => incrementValue("m")} disabled={isRunning} className="timer-arrow-btn">▲</button>
              <span className="timer-settings-value">{setMinutes.toString().padStart(2, "0")}</span>
              <button onClick={() => decrementValue("m")} disabled={isRunning} className="timer-arrow-btn">▼</button>
            </div>

            <span className="timer-colon-divider">:</span>

            {/* Seconds */}
            <div className="timer-settings-col">
              <span className="timer-settings-label">Seconds</span>
              <button onClick={() => incrementValue("s")} disabled={isRunning} className="timer-arrow-btn">▲</button>
              <span className="timer-settings-value">{setSeconds.toString().padStart(2, "0")}</span>
              <button onClick={() => decrementValue("s")} disabled={isRunning} className="timer-arrow-btn">▼</button>
            </div>
          </div>

          <div className="timer-actions">
            <button onClick={handleStartPause} className="timer-primary-btn">
              {isRunning ? "Pause" : "Start"}
            </button>
            <button onClick={handleReset} className="timer-secondary-btn">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimerWidget;
