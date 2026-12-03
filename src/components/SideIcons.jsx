import "./SideIcons.css";

function SideIcons() {
  return (
    <div className="side-icons">

      {/* Detailed Anchor */}
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="5" r="2.5" />
        <path d="M20 8V29" />
        <path d="M13 13H27" />
        <path d="M16 10L20 8L24 10" />
        <path d="M8 22C9 30 14 35 20 35C26 35 31 30 32 22" />
        <path d="M3 25L8 30L13 25" />
        <path d="M27 25L32 30L37 25" />
        <path d="M15 29L20 34L25 29" />
      </svg>

      {/* Nautical Bubbles */}
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="25" cy="13" r="10" />
        <circle cx="9" cy="27" r="5" />
        <circle cx="20" cy="35" r="1.5" fill="currentColor" />
        <path d="M22 7C25 5 29 6 31 9" />
      </svg>

      {/* Lighthouse with Light Rays */}
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M14 35H26L23 13H17L14 35Z" />
        <path d="M16 13H24V8H16V13Z" />
        <path d="M18 8V5H22V8" />
        <path d="M14 17H26M15 23H25M14 30H26" />
        <path d="M13 35H27" />

        {/* Light rays */}
        <path d="M14 7L8 5" />
        <path d="M26 7L32 5" />
        <path d="M20 3V0" />
        <path d="M10 12L5 12" />
        <path d="M30 12L35 12" />
      </svg>

    </div>
  );
}

export default SideIcons;