/* tooth3d.jsx — draggable 3D-ish tooth showpiece with spec callouts */

function Tooth3D({ autoRotate = true }) {
  const [rot, setRot] = React.useState({ x: -12, y: 18 });
  const dragging = React.useRef(false);
  const last = React.useRef({ x: 0, y: 0 });
  const autoRef = React.useRef(autoRotate);
  autoRef.current = autoRotate;

  // Auto-rotate Y axis
  React.useEffect(() => {
    let raf;
    const tick = () => {
      if (autoRef.current && !dragging.current) {
        setRot(r => ({ ...r, y: r.y + 0.25 }));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onDown = (e) => {
    dragging.current = true;
    const p = e.touches ? e.touches[0] : e;
    last.current = { x: p.clientX, y: p.clientY };
  };
  React.useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      const p = e.touches ? e.touches[0] : e;
      const dx = p.clientX - last.current.x;
      const dy = p.clientY - last.current.y;
      last.current = { x: p.clientX, y: p.clientY };
      setRot(r => ({ x: Math.max(-60, Math.min(60, r.x - dy * 0.4)), y: r.y + dx * 0.5 }));
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  return (
    <div className="tooth-stage">
      <div className="bg-grid" />
      <div className={"tooth-orbit" + (dragging.current ? " drag" : "")}
        onMouseDown={onDown} onTouchStart={onDown}
        style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
        <div className="tooth-rings">
          <div className="tooth-ring r1" />
          <div className="tooth-ring r2" />
          <div className="tooth-ring r3" />
        </div>
        <div className="tooth-implant" />
        <div className="tooth-body" />
        <div className="tooth-root" style={{ filter: "blur(0.5px)", opacity: 0.4 }} />
      </div>

      {/* Spec callouts */}
      <div className="tooth-spec" style={{ top: "14%", left: "4%" }}>
        <span>LAYER</span>
        <span className="line" />
        <span className="val">25µm</span>
      </div>
      <div className="tooth-spec" style={{ top: "32%", right: "4%", flexDirection: "row-reverse" }}>
        <span className="val">±20µm</span>
        <span className="line" style={{ background: "linear-gradient(90deg, transparent, var(--accent))" }} />
        <span>TOLERANCE</span>
      </div>
      <div className="tooth-spec" style={{ bottom: "20%", left: "2%" }}>
        <span>MATERIAL</span>
        <span className="line" />
        <span className="val">Zr · 99.9%</span>
      </div>
      <div className="tooth-spec" style={{ bottom: "4%", right: "6%", flexDirection: "row-reverse" }}>
        <span className="val">1,200 N</span>
        <span className="line" style={{ background: "linear-gradient(90deg, transparent, var(--accent))" }} />
        <span>BITE FORCE</span>
      </div>

      {/* Rotate hint */}
      <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", fontSize: 11, fontFamily: "var(--ff-mono)", color: "var(--fg-mute)", letterSpacing: "0.08em" }}>
        ↻ DRAG TO ROTATE
      </div>
    </div>
  );
}

window.Tooth3D = Tooth3D;
