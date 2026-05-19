/* icons.jsx — minimal stroke icon set (no emoji) */

const Icon = ({ name, size = 18, stroke = 1.6, color = "currentColor" }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none",
              stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "arrow-right": return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case "arrow-left":  return <svg {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
    case "chevron-down":return <svg {...p}><path d="M6 9l6 6 6-6" /></svg>;
    case "chevron-left":return <svg {...p}><path d="M15 6l-6 6 6 6" /></svg>;
    case "chevron-right":return <svg {...p}><path d="M9 6l6 6-6 6" /></svg>;
    case "check":       return <svg {...p}><path d="M5 12l4 4 10-10" /></svg>;
    case "x":           return <svg {...p}><path d="M6 6l12 12M6 18L18 6" /></svg>;
    case "spark":       return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></svg>;
    case "scan":        return <svg {...p}><path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3M4 12h16" /></svg>;
    case "cpu":         return <svg {...p}><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>;
    case "printer":     return <svg {...p}><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>;
    case "implant":     return <svg {...p}><path d="M12 3c3 0 5 2 5 5 0 2-1 3-1 5l-1 4-1 4h-4l-1-4-1-4c0-2-1-3-1-5 0-3 2-5 5-5z"/></svg>;
    case "calendar":    return <svg {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case "upload":      return <svg {...p}><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>;
    case "download":    return <svg {...p}><path d="M12 4v12M6 10l6 6 6-6M4 20h16"/></svg>;
    case "user":        return <svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>;
    case "users":       return <svg {...p}><circle cx="9" cy="8" r="4"/><path d="M2 21c1.2-4 4-6 7-6s5.8 2 7 6"/><circle cx="18" cy="6" r="3"/><path d="M16 13c3 0 6 2 6 6"/></svg>;
    case "shield":      return <svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>;
    case "globe":       return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>;
    case "moon":        return <svg {...p}><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/></svg>;
    case "sun":         return <svg {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2 2M17.1 17.1l2 2M4.9 19.1l2-2M17.1 6.9l2-2"/></svg>;
    case "clock":       return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "file":        return <svg {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>;
    case "play":        return <svg {...p}><path d="M6 4l14 8-14 8z"/></svg>;
    case "stl":         return <svg {...p}><path d="M4 7l8-4 8 4-8 4-8-4zM4 12l8 4 8-4M4 17l8 4 8-4"/></svg>;
    case "leaf":        return <svg {...p}><path d="M5 21V11c0-4 4-8 8-8h7v7c0 4-4 8-8 8H5z M5 21l9-9"/></svg>;
    case "lab":         return <svg {...p}><path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/></svg>;
    case "wave":        return <svg {...p}><path d="M3 12c3 0 3-6 6-6s3 12 6 12 3-6 6-6"/></svg>;
    case "lock":        return <svg {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case "search":      return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></svg>;
    case "more":        return <svg {...p}><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>;
    case "rotate":      return <svg {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg>;
    case "plus":        return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus":       return <svg {...p}><path d="M5 12h14"/></svg>;
    case "send":        return <svg {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>;
    case "logout":      return <svg {...p}><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h12"/></svg>;
    default: return null;
  }
};

window.Icon = Icon;
