<template>
  <svg class="corner-bot" viewBox="0 0 120 128" aria-hidden="true" fill="none">
    <defs>
      <radialGradient id="bot-shell" cx="36%" cy="20%" r="82%">
        <stop stop-color="white" />
        <stop offset=".48" stop-color="#eef5fc" />
        <stop offset=".82" stop-color="#c2d2e1" />
        <stop offset="1" stop-color="#7c92ac" />
      </radialGradient>
      <linearGradient id="bot-trim" x2="1" y2=".3">
        <stop stop-color="#758ba3" />
        <stop offset=".42" stop-color="#f6fbff" />
        <stop offset="1" stop-color="#9eafbe" />
      </linearGradient>
      <linearGradient id="bot-glass" x2=".6" y2="1">
        <stop stop-color="#314455" />
        <stop offset=".5" stop-color="#0b1622" />
        <stop offset="1" stop-color="#030913" />
      </linearGradient>
      <linearGradient id="bot-light" x2="0" y2="1">
        <stop stop-color="#a5ffff" />
        <stop offset="1" stop-color="#15e3ff" />
      </linearGradient>
      <g id="bot-foot">
        <rect x="0" y="101" width="16" height="17" rx="6" fill="url(#bot-trim)" />
        <rect x="-8" y="112" width="31" height="12" rx="6" fill="#33dcee" />
        <rect x="-8" y="110" width="31" height="12" rx="6" fill="url(#bot-shell)" />
      </g>
    </defs>
    <ellipse cx="60" cy="123" rx="44" ry="4" fill="#001728" opacity=".25" />
    <use href="#bot-foot" x="35" />
    <use href="#bot-foot" x="69" />
    <rect x="35" y="67" width="50" height="43" rx="20" fill="url(#bot-shell)" />
    <path d="M43 74q17 16 34 0" stroke="#14889f" stroke-width="5" />
    <circle cx="60" cy="92" r="4" fill="#478097" />
    <circle cx="60" cy="92" r="2.6" fill="#57f6ff" />
    <g class="arm">
      <rect
        x="79"
        y="74"
        width="15"
        height="31"
        rx="8"
        fill="url(#bot-shell)"
        transform="rotate(-20 86 82)"
      />
    </g>
    <rect
      x="26"
      y="74"
      width="15"
      height="31"
      rx="8"
      fill="url(#bot-shell)"
      transform="rotate(20 34 82)"
    />
    <g class="head">
      <rect x="7" y="29" width="106" height="33" rx="15" fill="url(#bot-trim)" />
      <rect x="12" y="31" width="96" height="29" rx="12" fill="#47e8f8" />
      <rect x="15" y="6" width="90" height="74" rx="33" fill="url(#bot-shell)" />
      <path d="M46 10q14-4 28 0" stroke="#68e6f2" stroke-width="4" stroke-linecap="round" />
      <g class="visor">
        <rect x="22" y="16" width="76" height="59" rx="25" fill="url(#bot-trim)" />
        <rect x="24" y="18" width="72" height="55" rx="23" fill="url(#bot-glass)" />
        <path d="M31 40Q32 22 50 22H68Q39 25 31 40" fill="white" opacity=".16" />
        <circle cx="60" cy="24" r="2.6" fill="#020815" />
        <circle cx="61" cy="23" r="1" fill="#55718e" />
        <g class="gaze">
          <g class="eyes" fill="url(#bot-light)">
            <rect x="39" y="36" width="15" height="20" rx="6" />
            <rect x="66" y="36" width="15" height="20" rx="6" />
          </g>
          <path
            class="smile"
            d="M37 51q9-18 18 0m10 0q9-18 18 0"
            stroke="#65faff"
            stroke-width="6"
            stroke-linecap="round"
          />
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.corner-bot {
  position: fixed;
  left: calc(12px + env(safe-area-inset-left, 0px));
  bottom: calc(10px + env(safe-area-inset-bottom, 0px));
  z-index: 10;
  width: clamp(48px, 6vw, 88px);
  height: auto;
  overflow: visible;
  pointer-events: none;
  filter: drop-shadow(0 4px 5px #02172b38);
  animation: peek 3.6s 0.95s ease-in-out backwards;
}
.head {
  --left: rotate(-7deg);
  --right: rotate(7deg);
  transform-origin: 60px 76px;
  animation: scan 2.4s 1.55s ease-in-out;
}
.visor {
  --left: translateX(-6px);
  --right: translateX(6px);
  animation: scan 2.4s 1.5s ease-in-out;
}
.gaze {
  --left: translateX(-11px);
  --right: translateX(11px);
  filter: drop-shadow(0 0 4px #00ebff88);
  animation: scan 2.4s 1.4s ease-in-out;
}
.eyes {
  transform-origin: 60px 46px;
  animation: blink 4s 1.5s infinite;
}
.smile {
  opacity: 0;
}
.arm {
  transform-origin: 86px 82px;
  animation: wave 8s 4.35s ease-in-out infinite;
}
@keyframes peek {
  from {
    translate: 0 calc(120% + 24px + env(safe-area-inset-bottom, 0px));
    pointer-events: none;
  }
  12%,
  84% {
    translate: 0 calc(50% + 10px + env(safe-area-inset-bottom, 0px));
    pointer-events: none;
  }
  94% {
    translate: 0 -5%;
  }
  to {
    translate: 0 0;
  }
}
@keyframes scan {
  12%,
  42% {
    transform: var(--left);
  }
  58%,
  88% {
    transform: var(--right);
  }
}
@keyframes blink {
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
  12%,
  19% {
    transform: rotate(-114deg);
  }
  8%,
  16% {
    transform: rotate(-80deg);
  }
}
@media (hover: hover) and (pointer: fine) {
  .corner-bot {
    pointer-events: auto;
    transition: transform 0.3s ease;
  }
  .corner-bot:hover {
    transform: translateY(-5px) rotate(5deg);
  }
  .corner-bot:hover .eyes {
    opacity: 0;
  }
  .corner-bot:hover .smile {
    opacity: 1;
  }
  .corner-bot:hover .arm {
    animation: greet 0.25s ease-in-out infinite alternate;
  }
}
@keyframes greet {
  from {
    transform: rotate(-80deg);
  }
  to {
    transform: rotate(-114deg);
  }
}
</style>
