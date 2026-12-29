"use client";

import { X } from "lucide-react";
import { type ReactNode, useRef } from "react";

type ControlProps = { id: string; title: string; children: ReactNode };

export function ProjectButton({ id, title, children, className }: ControlProps & { className: string }) {
  return (
    <button data-cursor-label="ببینید" type="button" className={className} aria-haspopup="dialog" aria-controls={id}
      aria-label={`مشاهدهٔ پروژهٔ ${title}`}
      onClick={() => {
        const dialog = document.getElementById(id) as HTMLDialogElement;
        dialog.showModal();
        dialog.scrollTop = 0;
      }}>
      {children}
    </button>
  );
}

export function ProjectDialog({ id, title, label, children }: ControlProps & { label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <dialog ref={ref} id={id} aria-label={title} className="project-dialog"
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}>
      <div className="relative">
        <div className="dialog-toolbar">
          <span className="category">{label}</span>
          <button data-cursor-label="ببینید" className="close-dialog" onClick={() => ref.current?.close()} aria-label="بستن پروژه">
            <X size={21} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
