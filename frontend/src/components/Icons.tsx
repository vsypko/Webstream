export function MenuBar({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <rect x="1.5" y="1" width={21} height={4} />
      <rect x="1.5" y="10" width={21} height={4} />
      <rect x="1.5" y="19" width={21} height={4} />
    </svg>
  );
}

export function Xmark({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <polygon points="4,1 12,9 20,1 23,4 15,12 23,20 20,23 12,15 4,23 1,20 9,12 1,4" />
    </svg>
  );
}

export function DrawerIcon({ size = 16, open = false, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className={className}>
      <rect x="2" y="2" rx="3" ry="3" width={20} height={20} />
      <line x1="10" y1="2" x2="10" y2="22" />
      <path d="M4 6 h4 m0 3 h-4 m0 3 h4" />
      <path d={open ? "M18 8 l-5 4 l5 4" : "M13 8 l5 4 l-5 4"} />
    </svg>
  );
}

export function ArrowRight({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M10 22 a1.2 1.2 0 0 1 -2 -1 v-18 a1.2 1.2 0 0 1 2 -1 l8 9 a1.5 1.5 0 0 1 0 2  Z" />
    </svg>
  );
}

export function ArrowLeft({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M14 2 a1.2 1.2 0 0 1 2 1 v18 a1.2 1.2 0 0 1 -2 1 l-8 -9 a1.5 1.5 0 0 1 0 -2  Z" />
    </svg>
  );
}

export function ArrowUp({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M22 14 a1.2 1.2 0 0 1 -1 2 h-18 a1.2 1.2 0 0 1 -1 -2 l9 -8 a1.5 1.5 0 0 1 2 0 Z" />
    </svg>
  );
}

export function ArrowDown({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M2 10 a1.2 1.2 0 0 1 1 -2 h18 a1.2 1.2 0 0 1 1 2 l-9 8 a1.5 1.5 0 0 1 -2 0 Z" />
    </svg>
  );
}

export function WiFi({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M1 6 A20 20 0 0 1 23 6" />
      <path d="M4 11 A14 14 0 0 1 20 11" />
      <path d="M7 16 A8 8 0 0 1 17 16" />
      <circle cx="12" cy="21" r="1" />
    </svg>
  );
}

export function Edit({ size = 16, className = "" }) {
  return (
    <svg height={size} width={size} viewBox="0 0 24 24" className={className}>
      <path d="M15 4 l3 -3 a6 6 0 0 1 5 5 l-3 3 a6 6 0 0 0 -5 -5 m-1 1 a6 6 0 0 1 5 5 l-10 10 l-6 1 l1 -6 Z m-10 10 a6 6 0 0 1 5 5 m-9 4 l20 0" />
    </svg>
  );
}

export function Delete({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M10 2 a1 2 0 0 1 1 -1 h2 a1 2 0 0 1 1 1 Z" />
      <path d="M4 4 a1 2 0 0 1 1 -2 h14 a1 2  0 0 1 1 2 Z" />
      <circle cx="18" cy="21" r="1" />
      <path d="M17 21 h-11 l-1 -15 h14 l-1 14" />

      <path d="M8 8 l0.5 11" stroke-linecap="round" />
      <path d="M12 8 l0 11" stroke-linecap="round" />
      <path d="M16 8 l-0.5 11" stroke-linecap="round" />
    </svg>
  );
}
export function Play({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M8 22 a1.5 1.5 0 0 1 -2 -1 v-18 a1.5 1.5 0 0 1 2 -1 l12 9 a1.5 1.5 0 0 1 0 2  Z" />
    </svg>
  );
}

export function StopIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <rect x="1" y="1" rx="4" ry="4" width={21} height={21} />
    </svg>
  );
}

export function ArrowsExpand({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.2} stroke={color} fill="none">
      <polygon points="1,1 8,1 6,3 9,6 6,9 3,6 1,8" />
      <polygon points="23,1 23,8 21,6 18,9 15,6 18,3 16,1" />
      <polygon points="23,23 16,23 18,21 15,18 18,15 21,18 23,16" />
      <polygon points="1,23 1,16 3,18 6,15 9,18 6,21 8,23" />
    </svg>
  );
}

export function ArrowsNarrow({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.2} stroke={color} fill="none">
      <polygon points="9,9 2,9 4,7 1,4 4,1 7,4 9,2" />
      <polygon points="15,9 15,2 17,4 20,1 23,4 20,7 22,9" />
      <polygon points="15,15 22,15 20,17 23,20 20,23 17,20 15,22" />
      <polygon points="9,15 9,22 7,20 4,23 1,20 4,17 2,15" />
    </svg>
  );
}

export function TurnOff({ size = 16, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="2" x2="12" y2="12" />
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
    </svg>
  );
}

export function Ok({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M3 6 a10 15 0 0 1 7 8 a12 20 0 0 1 8 -13 l2 3 a12 20 1 0 0 -8.2 13 a1 1 0 0 1 -3 0 a10 15 1 0 0 -7 -8 Z" />
    </svg>
  );
}

export function Add({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M2 14 v-4 h8 v-8 h4 v8 h8 v4 h-8 v8 h-4 v-8 Z" />
    </svg>
  );
}

export function RobotSideEmoji({ size = 16, className = "" }) {
  const robotAnimation = `
      .arm .arm-all {
        transform-origin: 32px 37px;
        animation: rotate-all 2s ease-in-out infinite alternate;
      }

      @keyframes rotate-all {
        0% { transform: rotate(-30deg); }
        100% { transform: rotate(30deg); }
      }

      .arm .arm-upper {
        transform-origin: 16px 15px;
        animation: rotate-arm 2s ease-in-out infinite alternate;
      }

      @keyframes rotate-arm {
        0% { transform: rotate(20deg); }
        100% { transform: rotate(-28deg); }
      }

      .motors rect, .motors circle {
        animation: greyOut 3s ease-out infinite alternate;
      }

      @keyframes greyOut {
        0% {}
        100% { fill: lightsteelblue; }
      }
      
      .motorsoff rect, .motorsoff circle {
        fill: lightsteelblue;
      }
      
      .robot.contour rect, .robot.contour circle {
        fill: none;
        stroke: currentColor;
      }
    `;

  return (
    <svg width={size} height={size} viewBox="0 0 68 68" className={className}>
      <style>{robotAnimation}</style>
      <rect x="6" y="44" width="50" height="16" rx="8" fill="black" stroke="#FFF" strokeWidth="1.5" />
      <rect x="12" y="40" width="15" height="3" fill="#C60" stroke="#FFF" />
      <g className="arm-all">
        <rect x="12" y="33" width="20" height="8" fill="#C60" stroke="#FFF" transform="rotate(40 33 34)" />
        <g className="arm-upper">
          <rect x="34" y="8" width="16" height="10" fill="#333" stroke="#FFF" strokeWidth="1.5" />
          <rect x="14" y="18" width="24" height="8" fill="#C60" stroke="#FFF" />
          <circle cx="13" cy="22" r="5" fill="#333" stroke="#FFF" strokeWidth="1" />
          <circle cx="40" cy="22" r="5" fill="#333" stroke="#FFF" strokeWidth="1" />
        </g>
        <circle cx="32" cy="38" r="5" fill="#333" stroke="#FFF" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function RobotUpEmoji({ size = 16, className = "" }) {
  const robotAnimation = `
      .map .tower .tower-rotate {
        transform-origin: 30px 28px;
        animation: base 4s ease-in-out infinite alternate;
      }
      @keyframes base {
        0% { transform: rotate(-90deg); }
        100% { transform: rotate(90deg); }
      }
      
      .map .moving {
        animation: bounce 1.5s ease-in-out infinite alternate;
      }
      @keyframes bounce {
        0% { transform: translateX(-6px); }
        100% { transform: translateX(8px); }
      }

      .nomap rect, .nomap circle {
        fill: lightsteelblue;
      }

      .contour rect, .contour circle {
        fill: none;
        stroke: currentColor;
      }
      .robot.contour polygon, .robot.contour line {
        fill: none;
        stroke: currentColor;
        opacity: 0.2;
      }
    `;

  return (
    <svg width={size} height={size} viewBox="0 0 68 68" className={className}>
      <style>{robotAnimation}</style>
      <g>
        <polygon
          points="1 50,1 0,21 10,42 0,63 10,63 64,42 54,21 64,0 54"
          fill="#708099"
          stroke="#b0cce0"
          strokeWidth="2"
        />
        <line x1="21" y1="10" x2="21" y2="64" stroke="#b0cce0" strokeWidth="2" />
        <line x1="42" y1="0" x2="42" y2="54" stroke="#b0cce0" strokeWidth="2" />
      </g>

      <g className={className}>
        <rect x="6" y="14" width="50" height="8" rx="3" fill="#000" stroke="#FFF" strokeWidth="1.5" />
        <rect x="6" y="42" width="50" height="8" rx="3" fill="#000" stroke="#FFF" strokeWidth="1.5" />

        <rect x="12" y="23" width="26" height="18" fill="#C60" stroke="#FFF" />

        <g className="tower-rotate">
          <rect x="12" y="30" width="18" height="5" fill="#C60" stroke="#FFF" strokeWidth="1" />
          <rect x="8" y="30" width="5" height="10" fill="#222" stroke="#FFF" strokeWidth="1" />

          <circle cx="30" cy="28" r="6" fill="#222" stroke="#FFF" strokeWidth="1" />

          <rect x="13" y="35" width="26" height="5" fill="#C60" stroke="#FFF" strokeWidth="1" />

          <rect x="34" y="30" width="16" height="10" fill="#000" stroke="#FFF" strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}

export function BatteryIcon({
  id,
  width,
  height,
  level,
  charging,
}: {
  id: string;
  width: number;
  height: number;
  level: number;
  charging?: boolean;
}) {
  const safeLevel = Math.max(0, Math.min(100, isFinite(level) ? level : 0));
  const color = safeLevel < 25 ? "#FF3030" : safeLevel >= 80 ? "#10A000" : "#EE0";

  return (
    <div className="flex items-center">
      {charging && <span>{safeLevel + "%"}</span>}
      <svg width={width} height={height} viewBox="0 0 30 14">
        <rect x="1" y="1" width="26" height="12" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="27" y="5" width="2" height="4" rx="1" ry="1" fill="currentColor" />
        <rect
          x="2"
          y="2"
          width={24 * (safeLevel / 100) + 6 * Math.sin(Math.PI * (safeLevel / 100))}
          height="10"
          rx="1"
          ry="1"
          fill={`url(#${id})`}
        />
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset={`${safeLevel}%`} stopColor={color} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {charging && (
          <text x="14" y="12" fontSize="13" fontWeight={900} fill="red" textAnchor="middle">
            ⚡︎
          </text>
        )}
      </svg>
    </div>
  );
}

export function SiteIcon({ size = 16, className = "" }) {
  const siteIconStyle = `
    .animated .animate {
      transform-origin: 18px 36px;
      transform-box: view-box;
      animation: pump 3s infinite alternate;
    }
    @keyframes pump {
      0% { transform: rotate(-20deg); }
      100% { transform: rotate(30deg); }
    }

    .animated .pumpst {
      animation: pumpst 3s infinite alternate;
    }
    @keyframes pumpst {
      0% { transform: translate(0px, 3px); }
      100% { transform: translate(0px, -6px); }
    }

    .site.contour rect,
    .site.contour circle,
    .site.contour path,
    .site.contour line {
      fill: none;
      stroke: currentColor;
    }

    .contour .oiltank {
      fill: currentColor !important;
    }

  `;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} strokeWidth="1" stroke="currentColor">
      <style>{siteIconStyle}</style>
      <line x1="1" y1="63" x2="63" y2="63" strokeWidth={2} strokeLinecap="round" />
      <g>
        <rect x="2" y="55" width={4} height={8} fill="#20a050" />
        <rect x="7" y="59" width={20} height={4} fill="#20a050" />
        <path d="M10 59 l6 -25 a2 4 0 0 1 4 0 l6 25" strokeWidth={2} fill="none" />
        <path d="M11 59 l10 -18 h-6 l10 18" fill="none" />

        <line x1="4" y1="40" x2="4" y2="61" strokeWidth={1.5} transform="translate(0, 1)" className="pumpst" />
        <g className="animate">
          <rect x="5" y="32" rx="3" width={28} height={2} fill="darkorange" />
          <path d="M4 24 c-5 4 -1 17 2 20 h2 c-1 -5 -3 -5 -1 -20 z" fill="darkorange" />
        </g>
      </g>
      <path d="M28 62 l4 -58 h5 l4 58 m-3 -42 h-7 m-1 10 h9  m1 10 h-10" fill="#20a050" />
      <path
        d="m39 8 a0.5 0.5 0 0 1 0.5 0.5 v1 a0.5 0.5 0 0 1 -0.5 0.5 h-9 a0.5 0.5 0 0 1 -0.5 -0.5 v-1 a0.5 0.5 0 0 1 0.5 -0.5 Z"
        fill="currentColor"
      />
      <path fill="#20a050" d="M34 62 v-2 a 1 1 0 0 1 1 -1 h22 a 1 1 0 0 1 1 1 v2 Z" />
      <path d="M46 22 v-3 a4 4 0 0 1 4 -4 h2 a4 4 0 0 1 4 4 v20 h3 a3 3 0 0 1 3 3 v22" strokeWidth={2} fill="none" />
      <path
        d="M36 59 v-5 a1 1 0 0 1 0 -2 v-4 a1 1 0 0 1 0 -2 v-14 a8 8 0 0 1 8 -8 v-2 h4 v2 a8 8 0 0 1 8 8 v14 a1 1 0 0 1 0 2 v4 a1 1 0 0 1 0 2 v5 Z"
        className="oiltank"
        fill="#C60"
      />
    </svg>
  );
}

export function ReportsIcon({ size = 16, className = "" }) {
  const ReportsIconStyle = `
    .reports.contour rect,
    .reports.contour circle,
    .reports.contour path,
    .reports.contour line {
      fill: none;
      stroke: currentColor;
    }

  `;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
    >
      <style>{ReportsIconStyle}</style>
      <line x1="6" y1="8" x2="30" y2="8" />
      <line x1="6" y1="14" x2="30" y2="14" />
      <line x1="6" y1="20" x2="30" y2="20" />
      <path
        d="M63 8 v53 a2 2 0 0 1 -2 2 h-58 a2 2 0 0 1 -2 -2 v-58 a2 2 0 0 1 2 -2 h50 l10 8 l-8 0 a2 2 0 0 1 -2 -2 v-6 z"
        fill="none"
      />
      <path d="M6 26 m -2 2 l2 -2 l2 2 m -2 -2 v32 h28 m-2 -2 l2 2 l -2 2" fill="none" />
      <path
        d="M10 29 v28 m5 0 v-28 m5 0 v28 m5 0 v-28 m5 0 v28 m1 -5 h-25 m0 -5 h25 m0 -5 h-25 m0 -5 h25 m0 -5 h-25"
        strokeWidth={0.3}
      />

      <path
        d="M38 9 a10 15 0 0 1 7 8 a12 20 0 0 1 8 -13 v5 a12 20 1 0 0 -6.2 10 a1 1 0 0 1 -3 0 a10 15 1 0 0 -7 -8 Z"
        fill="green"
      />
      <g>
        <path d="M41 35 a14 14 1 1 0 20 14 h-14 z" fill="blue" />
        <path d="M42 33 a14 14 0 0 1 7 -0.5 l-2 14 z" fill="red" />
        <path d="M51 33 a14 14 0 0 1 8 6 l-11 8 z" fill="yellow" />
        <path d="M60 40 a14 14 0 0 1 2 8 l-13 0 z" fill="green" />
      </g>

      <path
        d="M10 50 a2 2 1 1 0 2 0.5 l6 -15 a2 2 0 1 1 2 1 l4 8 a2 2 1 1 0 2 0 l10 -16 a2 2 0 1 1 0.5 0.5"
        strokeWidth={1.5}
        stroke="currentColor"
        fill="none"
      />
    </svg>
  );
}

export function RotateIcon({ size = 16, value = 0, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
    >
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontWeight="100"
        stroke="none"
        fill="currentColor"
      >
        {value + "°"}
      </text>
      <path d="M5 16 a28 28 0 1 10 26" fill="none" />
      <polyline points="5,3 5,15 18,15" fill="none" />
    </svg>
  );
}

export function PlusIcon({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
      fill="none"
    >
      <line x1="16" x2="16" y1="0" y2="32" />
      <line x1="0" x2="64" y1="16" y2="16" />
    </svg>
  );
}
export function MinusIcon({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
      fill="none"
    >
      <line x1="0" x2="64" y1="16" y2="16" />
    </svg>
  );
}

export function CameraIcon({ size = 16, title = "def", className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path d="M4 16 a4 4 0 0 1 4 -4 h44 a4 4 0 0 1 4 4 v8 l7 -5 v24 l-7 -5 v8 a4 4 0 0 1 -4 4 h-44 a4 4 0 0 1 -4 -4 Z" />
      <text
        x="50%"
        y="50%"
        fontWeight="100"
        stroke="none"
        fill="currentColor"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {title}
      </text>
    </svg>
  );
}

export function AccordionIcon({ size = 16, className = "", down = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
    >
      {down && <path d="M1 10 l15 12 l15 -12" fill="none" />}
      {!down && <path d="M1 22 l15 -12 l15 12" fill="none" />}
    </svg>
  );
}
