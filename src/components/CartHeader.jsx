import React from "react";
import { useNavigate } from "react-router";

export default function CartHeader() {
  const navigator = useNavigate();

  return (
    <header className="header-cart">
      <a onClick={() => navigator("/")} className="back-btn">
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.5"
            d="M15 19l-7-7 7-7"
          ></path>
        </svg>
      </a>
      <h1 className="page-title">Review Order</h1>
    </header>
  );
}
