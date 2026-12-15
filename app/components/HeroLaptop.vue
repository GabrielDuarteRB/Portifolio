<template>
  <svg class="hero-laptop" viewBox="0 0 500 460" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="case-blue" x2="1" y2="1">
        <stop stop-color="#4bc4ff" />
        <stop offset=".5" stop-color="var(--primary)" />
        <stop offset="1" stop-color="#004884" />
      </linearGradient>
      <linearGradient id="keyboard-blue" x2="0" y2="1">
        <stop stop-color="#70cdff" />
        <stop offset="1" stop-color="#d9f3ff" />
      </linearGradient>
      <pattern id="keys" width="20" height="10" patternUnits="userSpaceOnUse">
        <rect width="17" height="8" rx="2" fill="#06568c" />
      </pattern>
      <pattern id="laptop-dots" width="19" height="19" patternUnits="userSpaceOnUse">
        <circle cx="9" cy="9" r="1.5" fill="var(--cyan)" opacity=".32" />
      </pattern>
      <radialGradient id="laptop-shadow">
        <stop stop-color="#00659d" stop-opacity=".24" />
        <stop offset="1" stop-color="#00659d" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle cx="250" cy="226" r="212" fill="url(#laptop-dots)" />
    <g stroke="var(--cyan)" stroke-width="1" opacity=".32">
      <circle cx="250" cy="226" r="212" />
      <circle cx="250" cy="226" r="230" stroke-dasharray="2 9" />
      <ellipse cx="250" cy="226" rx="276" ry="125" transform="rotate(-30 250 226)" />
    </g>
    <g fill="var(--cyan)">
      <circle cx="250" cy="14" r="4" />
      <circle cx="38" cy="226" r="3" />
      <circle cx="454" cy="53" r="5" fill="var(--accent)" />
      <path
        d="M73 30q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13M442 364q0 18 18 18-18 0-18 18 0-18-18-18 18 0 18-18"
      />
    </g>
    <ellipse cx="221" cy="394" rx="214" ry="37" fill="url(#laptop-shadow)" />
    <g class="computer">
      <g transform="matrix(1 .18 -.14 1 108 48)">
        <rect x="5" y="-3" width="350" height="226" rx="16" fill="url(#case-blue)" />
        <rect width="350" height="226" rx="16" fill="#003764" />
        <rect x="11" y="13" width="328" height="200" rx="7" fill="#091e35" />
        <circle cx="175" cy="7" r="2" fill="#86dbff" />
        <path d="M11 44H339M57 44V213" stroke="#1d4264" stroke-width="2" />
        <circle cx="27" cy="29" r="4" fill="var(--accent)" />
        <circle cx="41" cy="29" r="4" fill="#ffbd68" />
        <circle cx="55" cy="29" r="4" fill="#48dec2" />
        <g stroke-linecap="round" stroke-width="7">
          <path d="M30 65h9m-9 22h9m-9 22h9m-9 22h9m-9 22h9m-9 22h9" stroke="#355775" />
          <path
            d="M79 65h42m14 0h85M98 87h60m13 0h34M117 109h36m14 0h92M117 131h65m14 0h42M98 153h42M79 175h19"
            stroke="#4cc8ff"
          />
          <path d="M79 65h42M117 109h36M98 153h42" stroke="#ff835b" />
          <path d="M171 87h34M196 131h42" stroke="#e8f7ff" />
        </g>
        <path class="caret" d="M111 167v16" stroke="white" stroke-width="3" />
        <rect class="reveal" x="73" y="54" width="202" height="132" fill="#091e35" />
      </g>
      <path d="M13 340v10q0 10 12 12l326 59q11 2 20-6l56-57v-13Z" fill="url(#case-blue)" />
      <g transform="matrix(1 .18 -.94 1 77 274)">
        <path d="M0 0H350V60Q350 70 340 70H10Q0 70 0 60Z" fill="url(#keyboard-blue)" />
        <rect transform="translate(26 6)" width="298" height="38" rx="4" fill="url(#keys)" />
        <rect x="126" y="36" width="97" height="8" rx="2" fill="#06568c" />
        <rect x="131" y="48" width="88" height="18" rx="3" stroke="#5cb7e9" />
      </g>
    </g>
    <g class="code-badge">
      <g transform="translate(13 93) rotate(-10)">
        <rect y="5" width="102" height="76" rx="16" fill="#005a9a" />
        <rect width="102" height="76" rx="16" fill="url(#case-blue)" />
        <path
          d="m34 27-13 11 13 11m34-22 13 11-13 11M57 19 45 57"
          stroke="white"
          stroke-width="6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
    </g>
    <g class="pointer">
      <path
        d="M373 234 393 319 408 292 431 321 447 308 424 280 455 274Z"
        fill="var(--accent)"
        stroke="white"
        stroke-width="5"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>

<style scoped>
.hero-laptop {
  overflow: visible;
  width: 100%;
  height: auto;
  max-width: 500px;
  justify-self: center;
}
.computer,
.code-badge,
.pointer {
  filter: drop-shadow(0 10px 9px #00376424);
}
.computer {
  animation: float 6s ease-in-out infinite;
}
.code-badge {
  animation: float 4s -2s ease-in-out infinite;
}
.reveal {
  transform-origin: bottom;
  transform-box: fill-box;
  animation: type-lines 6s steps(6) infinite;
}
.caret {
  animation: blink 1s step-end infinite;
}
.pointer {
  animation: point 6s ease-in-out infinite;
}
@keyframes float {
  50% {
    transform: translateY(-11px);
  }
}
@keyframes type-lines {
  0%,
  100% {
    transform: scaleY(1);
  }
  42%,
  96% {
    transform: scaleY(0);
  }
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}
@keyframes point {
  45%,
  70% {
    transform: translate(-45px, -40px);
  }
  55% {
    transform: translate(-39px, -34px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .reveal {
    display: none;
  }
}
@media (max-width: 650px) {
  .hero-laptop {
    max-width: 320px;
  }
}
</style>
