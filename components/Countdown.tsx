"use client";

import { useEffect, useState } from "react";

const DEADLINE = new Date("2026-05-18T23:59:59+09:00").getTime();

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

function getRemaining(): Remaining {
  const diff = DEADLINE - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, ended: false };
}

const pad = (n: number) => n.toString().padStart(2, "0");

export default function Countdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    setRemaining(getRemaining());
    const id = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = remaining
    ? [
        { label: "DAYS", value: pad(remaining.days) },
        { label: "HOURS", value: pad(remaining.hours) },
        { label: "MINUTES", value: pad(remaining.minutes) },
        { label: "SECONDS", value: pad(remaining.seconds) },
      ]
    : [
        { label: "DAYS", value: "--" },
        { label: "HOURS", value: "--" },
        { label: "MINUTES", value: "--" },
        { label: "SECONDS", value: "--" },
      ];

  return (
    <section className="countdown" aria-label="이벤트 종료까지 남은 시간">
      <div className="container">
        <div className="countdown-card">
          <div className="countdown-head">
            <span className="countdown-eyebrow">⏳ 사전 신청 마감까지</span>
            <h3 className="countdown-title">
              {remaining?.ended ? (
                <>이벤트가 종료되었어요 🙏</>
              ) : (
                <>
                  5월 18일 자정까지 — <span className="accent">놓치지 마세요</span>
                </>
              )}
            </h3>
          </div>
          <div className="countdown-grid">
            {units.map((u, i) => (
              <div key={u.label} className="countdown-unit">
                <div className="countdown-value">{u.value}</div>
                <div className="countdown-label">{u.label}</div>
                {i < units.length - 1 && (
                  <span className="countdown-sep" aria-hidden>
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
