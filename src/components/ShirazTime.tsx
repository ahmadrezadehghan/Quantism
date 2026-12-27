"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tehran",
});

export default function ShirazTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      setTime(clock.format(Date.now()));
      timer = setTimeout(tick, 60_000 - Date.now() % 60_000 + 50);
    }
    tick();
    return () => clearTimeout(timer);
  }, []);
  return <span className="local-time tabular-nums">{time}</span>;
}
