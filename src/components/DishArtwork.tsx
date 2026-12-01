import React from "react";

interface DishArtworkProps {
  itemId: string;
}

export function DishArtwork({ itemId }: DishArtworkProps) {
  switch (itemId) {
    case "chai":
      return (
        <svg
          viewBox="0 0 120 96"
          className="h-20 w-24 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Steam lines */}
          <path
            d="M44 26C41 20 46 15 43 9"
            stroke="#E89B93"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M60 23C57 17 62 12 59 6"
            stroke="#F5EFE6"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M75 26C72 20 77 15 74 9"
            stroke="#E89B93"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Saucer */}
          <ellipse
            cx="60"
            cy="80"
            rx="34"
            ry="6.5"
            fill="#2B2624"
            stroke="#E89B93"
            strokeWidth="1.6"
            strokeOpacity="0.45"
          />
          {/* Kulhad / Cutting Chai Glass */}
          <path
            d="M39 36H81L74 75C73.4 77.8 70.9 79.5 68 79.5H52C49.1 79.5 46.6 77.8 46 75L39 36Z"
            fill="#C86D44"
            fillOpacity="0.22"
            stroke="#F5EFE6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Chai Liquid */}
          <path
            d="M41.5 45H78.5L73.5 73C73 75.2 71 76.5 68.7 76.5H51.3C49 76.5 47 75.2 46.5 73L41.5 45Z"
            fill="#D4845A"
            fillOpacity="0.78"
          />
          <ellipse cx="60" cy="45" rx="18.5" ry="3.6" fill="#E8A985" />
          {/* Rim */}
          <ellipse
            cx="60"
            cy="36"
            rx="21"
            ry="4"
            fill="#1B1918"
            stroke="#F5EFE6"
            strokeWidth="2"
          />
          <ellipse cx="60" cy="36.5" rx="16.5" ry="2.4" fill="#D4845A" opacity="0.65" />
        </svg>
      );

    case "coffee":
      return (
        <svg
          viewBox="0 0 120 96"
          className="h-20 w-24 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Steam */}
          <path
            d="M50 24C48 18 54 14 51 8"
            stroke="#E89B93"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M66 23C64 17 70 13 67 7"
            stroke="#F5EFE6"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Handle */}
          <path
            d="M80 43H86.5C91.7 43 95.5 46.8 95.5 52C95.5 57.2 91.7 61 86.5 61H79"
            stroke="#F5EFE6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Mug Body */}
          <path
            d="M36 35H80V63C80 73.5 71.5 81 61 81H55C44.5 81 36 73.5 36 63V35Z"
            fill="#2B2624"
            stroke="#F5EFE6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Crema / Foam top */}
          <ellipse cx="58" cy="35" rx="22" ry="5" fill="#4B2E22" stroke="#F5EFE6" strokeWidth="2" />
          <ellipse cx="58" cy="35" rx="16" ry="3" fill="#E89B93" fillOpacity="0.55" />
          {/* 30ml espresso level mark */}
          <path d="M46 53H53M46 59H50M46 65H53" stroke="#E89B93" strokeWidth="1.8" strokeLinecap="round" />
          <text
            x="56"
            y="62"
            fill="#F5EFE6"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            opacity="0.85"
          >
            30ml
          </text>
        </svg>
      );

    case "maggi":
      return (
        <svg
          viewBox="0 0 120 96"
          className="h-20 w-24 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Chopsticks */}
          <path d="M74 14L96 34" stroke="#E89B93" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M81 11L101 30" stroke="#EFE09D" strokeWidth="2.4" strokeLinecap="round" />
          {/* Noodle swirl mound */}
          <path
            d="M30 48C33 34 45 27 59 27C73 27 85 34 88 48"
            fill="#EFE09D"
            fillOpacity="0.22"
            stroke="#EFE09D"
            strokeWidth="2"
          />
          <path
            d="M36 45C42 39 48 47 54 41C60 35 66 46 72 40C77 35 81 42 84 45"
            stroke="#EFE09D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M41 37C47 32 53 39 59 34C65 30 71 38 77 35"
            stroke="#F5EFE6"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
          {/* Garden peas / veggies dots */}
          <circle cx="48" cy="40" r="2.3" fill="#6B8F71" />
          <circle cx="67" cy="38" r="2.3" fill="#C86D44" />
          <circle cx="58" cy="44" r="2.2" fill="#6B8F71" />
          {/* Bowl */}
          <path
            d="M24 48H94C93 67 79 80 59 80C39 80 25 67 24 48Z"
            fill="#2B2624"
            stroke="#F5EFE6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M44 80H74" stroke="#EFE09D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "white-sauce-pasta":
      return (
        <svg
          viewBox="0 0 120 96"
          className="h-20 w-24 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Creamy sauce bed */}
          <ellipse
            cx="60"
            cy="49"
            rx="33"
            ry="13"
            fill="#F5EFE6"
            fillOpacity="0.18"
            stroke="#EFE09D"
            strokeWidth="1.8"
          />
          {/* Penne pasta pieces */}
          <rect
            x="38"
            y="38"
            width="16"
            height="7.5"
            rx="3.5"
            transform="rotate(-18 38 38)"
            fill="#EFE09D"
            fillOpacity="0.88"
          />
          <rect
            x="56"
            y="34"
            width="16"
            height="7.5"
            rx="3.5"
            transform="rotate(14 56 34)"
            fill="#F5EFE6"
            fillOpacity="0.92"
          />
          <rect
            x="66"
            y="43"
            width="15"
            height="7"
            rx="3.5"
            transform="rotate(-10 66 43)"
            fill="#EFE09D"
            fillOpacity="0.85"
          />
          <rect
            x="44"
            y="45"
            width="15"
            height="7"
            rx="3.5"
            transform="rotate(8 44 45)"
            fill="#F5EFE6"
            fillOpacity="0.9"
          />
          {/* Herb & chili flecks */}
          <circle cx="52" cy="40" r="1.8" fill="#6B8F71" />
          <circle cx="64" cy="47" r="1.8" fill="#6B8F71" />
          <circle cx="72" cy="39" r="1.6" fill="#C86D44" />
          {/* Shallow Pasta Plate */}
          <path
            d="M21 51H99C96 68 81 79 60 79C39 79 24 68 21 51Z"
            fill="#2B2624"
            stroke="#F5EFE6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M40 79H80" stroke="#EFE09D" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case "french-fries":
    default:
      return (
        <svg
          viewBox="0 0 120 96"
          className="h-20 w-24 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Crisp Fries sticking out */}
          <rect
            x="39"
            y="18"
            width="7"
            height="36"
            rx="2.5"
            transform="rotate(-10 39 18)"
            fill="#EFE09D"
          />
          <rect
            x="49"
            y="13"
            width="7"
            height="40"
            rx="2.5"
            transform="rotate(-3 49 13)"
            fill="#F3D977"
          />
          <rect
            x="59"
            y="15"
            width="7"
            height="38"
            rx="2.5"
            transform="rotate(4 59 15)"
            fill="#EFE09D"
          />
          <rect
            x="69"
            y="19"
            width="7"
            height="35"
            rx="2.5"
            transform="rotate(11 69 19)"
            fill="#E6C964"
          />
          {/* Basket / Paper Sleeve */}
          <path
            d="M34 42C44 47 76 47 86 42L78 80H42L34 42Z"
            fill="#C86D44"
            fillOpacity="0.88"
            stroke="#F5EFE6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Small badge on sleeve */}
          <circle cx="60" cy="62" r="8" fill="#1B1918" stroke="#EFE09D" strokeWidth="1.5" />
          <text
            x="60"
            y="65"
            textAnchor="middle"
            fill="#EFE09D"
            fontSize="7"
            fontWeight="700"
            fontFamily="monospace"
          >
            30
          </text>
        </svg>
      );
  }
}
