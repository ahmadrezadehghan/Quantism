"use client";

import { useEffect } from "react";

function openSection(id: string) {
  const item = document.getElementById(id);
  if (item instanceof HTMLDetailsElement) item.open = true;
}

export default function RecordLinks() {
  useEffect(() => {
    const follow = () => openSection(location.hash.slice(1));
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  return (
    <>
      <a href="#publications" onClick={() => openSection("publications")}>مقالات</a>
      <a href="#resume" onClick={() => openSection("resume")}>رزومه</a>
    </>
  );
}
