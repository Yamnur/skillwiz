"use client";

import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      aria-describedby="success-message"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001a3d]/80 px-4"
    >
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center text-[#272727] shadow-2xl">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle
              aria-hidden="true"
              className="h-12 w-12 text-green-600"
            />
          </div>
        </div>

        <h2 id="success-title" className="text-3xl font-semibold text-[#00418d]">
          {title}
        </h2>
        <p id="success-message" className="mx-auto mb-8 mt-4 max-w-md text-gray-700">
          {message}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="rounded-md bg-[#00418d] px-10 py-3 font-medium text-white outline-none transition-colors hover:bg-[#042578] focus-visible:ring-2 focus-visible:ring-[#f6c648] focus-visible:ring-offset-2"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
