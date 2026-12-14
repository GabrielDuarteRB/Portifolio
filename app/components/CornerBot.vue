<template>
  <svg class="corner-bot" viewBox="0 0 84 74" aria-hidden="true" fill="none">
    <g stroke="#005487" stroke-width="3" stroke-linecap="round">
      <path d="M33 21V9" />
      <circle cx="33" cy="7" r="5" fill="var(--accent)" stroke="white" />
      <rect x="14" y="56" width="38" height="32" rx="12" fill="var(--primary)" />
      <path d="m27 66-4 4 4 4m12-8 4 4-4 4m-4-10-4 12" stroke="white" stroke-width="2" />
      <g class="arm">
        <path d="M52 69Q68 69 68 54" stroke-width="7" />
        <path d="M61 44v6a7 7 0 0 0 14 0v-6" stroke="var(--primary)" stroke-width="6" />
      </g>
      <rect x="5" y="17" width="56" height="42" rx="16" fill="var(--primary)" />
    </g>
    <rect x="10" y="23" width="46" height="30" rx="12" fill="#072941" />
    <path
      class="eyes"
      d="M23 33v6m20-6v6"
      stroke="#7feaff"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      class="happy-eyes"
      d="M18 37q5-9 10 0m10 0q5-9 10 0"
      stroke="#7feaff"
      stroke-width="3.5"
      stroke-linecap="round"
    />
    <path d="M29 44q4 5 8 0" stroke="white" stroke-width="2" stroke-linecap="round" />
  </svg>
</template>

<style scoped>
.corner-bot {
  position: fixed;
  left: calc(12px + env(safe-area-inset-left, 0px));
  bottom: 0;
  z-index: 10;
  width: clamp(46px, 5vw, 74px);
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 2px 4px #00376424);
}
.happy-eyes {
  opacity: 0;
}
.eyes {
  transform-origin: 33px 36px;
  animation: blink 4s infinite;
}
.arm {
  transform-origin: 66px 65px;
  animation: wave 7s 0.6s ease-in-out infinite;
}
@media (hover: hover) and (pointer: fine) {
  .corner-bot {
    pointer-events: auto;
    transform-origin: bottom center;
    transition: transform 0.35s cubic-bezier(0.2, 1.6, 0.4, 1);
  }
  .corner-bot:hover {
    transform: scale(1.18) rotate(5deg);
  }
  .corner-bot:hover .eyes {
    opacity: 0;
  }
  .corner-bot:hover .happy-eyes {
    opacity: 1;
  }
  .corner-bot:hover .arm {
    animation: greet 0.24s ease-in-out infinite alternate;
  }
}
@keyframes greet {
  from {
    transform: rotate(-8deg);
  }
  to {
    transform: rotate(21deg);
  }
}
@keyframes blink {
  0%,
  92%,
  100% {
    transform: scaleY(1);
  }
  96% {
    transform: scaleY(0.08);
  }
}
@keyframes wave {
  0%,
  24%,
  100% {
    transform: rotate(0);
  }
  5%,
  15% {
    transform: rotate(21deg);
  }
  10%,
  20% {
    transform: rotate(-8deg);
  }
}
</style>
