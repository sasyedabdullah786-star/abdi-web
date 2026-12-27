import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useProjects } from "@/lib/projects";
import { Logo } from "./Logo";
import "./story.css";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function Story3D() {
  const projects = useProjects();
  const dmj = projects.find((p) => p.slug === "dmj")?.screens ?? [];
  const ali = projects.find((p) => /alipur/i.test(p.name))?.screens ?? [];
  const shots = [dmj[0], dmj[1] ?? dmj[0], ali[0], ali[1] ?? ali[0]];
  const key = shots.join("|");
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Older browsers and reduced motion keep the still version
    if (!("CSSLayerBlockRule" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false;
    let cleanup = () => {};

    (async () => {
      const url: string = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
      const THREE: any = await import(/* @vite-ignore */ url);
      const images = await Promise.all(
        shots.map(
          (src) =>
            new Promise<HTMLImageElement | null>((done) => {
              if (!src) return done(null);
              const img = new Image();
              img.crossOrigin = "anonymous";
              img.onload = () => done(img);
              img.onerror = () => done(null);
              img.src = src;
            }),
        ),
      );
      const el = canvas.current;
      if (stopped || !el || !root.current) return;

      const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.z = 11.6;
      scene.add(new THREE.AmbientLight(0xffffff, 1.8));
      const sun = new THREE.DirectionalLight(0xffffff, 2.2);
      sun.position.set(3, 4, 6);
      const rim = new THREE.DirectionalLight(0xff5a1f, 3);
      rim.position.set(-5, -1, 1);
      scene.add(sun, rim);

      const material = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.25 });
      const solid = (shape: any, depth: number) => new THREE.ExtrudeGeometry(shape, { depth, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3 });
      const bracket = material("#2a1208");
      const piece = (points: number[][], mat: any) => {
        const g = solid(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2((x - 500) / 200, (250 - y) / 200))), 0.42);
        g.translate(0, 0, -0.21);
        return new THREE.Mesh(g, mat);
      };
      const left = piece([[110, 250], [260, 90], [348, 90], [198, 250], [348, 410], [260, 410]], bracket);
      const right = piece([[890, 250], [740, 90], [652, 90], [802, 250], [652, 410], [740, 410]], bracket);
      const slash = piece([[390.5, 450], [525.5, 50], [609.5, 50], [474.5, 450]], material("#ff5a1f"));
      const logo = new THREE.Group();
      logo.add(left, right, slash);

      const rounded = (w: number, h: number, r: number) => {
        const s = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      };
      const face = (w: number, h: number, r: number, map: any) => {
        const g = new THREE.ShapeGeometry(rounded(w, h, r), 12);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
        return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map }));
      };
      const texture = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        draw(c.getContext("2d")!);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      };
      const screens = images.map((img, i) =>
        texture(720, 1520, (c) => {
          if (img) {
            const h = (img.height * 720) / img.width;
            c.drawImage(img, 2, 2, 1, 1, 0, 0, 720, 1520);
            c.drawImage(img, 0, (1520 - h) / 2, 720, h);
          } else {
            c.fillStyle = "#ff8b61";
            c.fillRect(0, 0, 720, 1520);
            c.fillStyle = "#2a1208";
            c.font = "600 72px sans-serif";
            c.textAlign = "center";
            c.fillText(i < 2 ? "Daily Money" : "Alipur AI", 360, 730);
            if (i < 2) c.fillText("Journal", 360, 830);
          }
        }),
      );

      const phone = new THREE.Group();
      const body = solid(rounded(2.1, 4.32, 0.3), 0.16);
      body.translate(0, 0, -0.2);
      phone.add(new THREE.Mesh(body, new THREE.MeshStandardMaterial({ color: "#3a1f13", roughness: 0.25, metalness: 0.7 })));
      const screen = face(2, 4.22, 0.24, screens[0]);
      screen.position.z = 0.012;
      phone.add(screen);

      // Parts of the second screen lift off as separate layers
      const source = images[1];
      const layers = source
        ? [[0.196, 0.204], [0.414, 0.106]].map(([top, size]) => {
            const h = (source.height * 720) / source.width;
            const y = top * h;
            const height = size * h;
            const t = texture(675, Math.round(height), (c) =>
              c.drawImage(source, source.width * 0.032, top * source.height, source.width * 0.937, size * source.height, 0, 0, 675, height),
            );
            const mesh = face((675 * 2) / 720, (height * 2) / 720, 0.07, t);
            mesh.position.y = ((760 - (y + height / 2 + (1520 - h) / 2)) * 2) / 720;
            phone.add(mesh);
            return mesh;
          })
        : [];
      scene.add(logo, phone);

      const view = { fit: 1, x: 0, y: 0, scale: 1 };
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const wide = w >= 900;
        const visible = 6.65 * camera.aspect;
        view.x = wide ? visible * 0.24 : 0;
        view.y = wide ? 0 : 0.65;
        view.scale = wide ? 1.1 : 0.88;
        view.fit = Math.min(wide ? 1.1 : 0.9, (wide ? visible * 0.46 : visible) / 4.5);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(el);

      const theme = () => bracket.color.set(document.documentElement.classList.contains("dark") ? "#fff0ea" : "#2a1208");
      theme();
      const themeWatch = new MutationObserver(theme);
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

      let pointer = 0;
      const move = (e: PointerEvent) => (pointer = e.clientX / innerWidth - 0.5);
      addEventListener("pointermove", move);

      let now = 0;
      let shown = 0;
      renderer.setAnimationLoop((ms: number) => {
        const box = root.current!.getBoundingClientRect();
        if (box.bottom < 0) return;
        now += (clamp((72 - box.top) / Math.max(1, box.height - el.clientHeight)) - now) * 0.12;
        const part = (a: number, b: number) => {
          const v = clamp((now - a) / (b - a));
          return v * v * (3 - 2 * v);
        };
        const sway = Math.sin(ms / 1250);
        const end = part(0.88, 1);
        const open = part(0.08, 0.26) * (1 - end);
        const rise = part(0.14, 0.32);
        const pop = part(0.36, 0.46) * (1 - part(0.53, 0.6));

        left.position.x = -open * 3.4;
        left.rotation.y = open * 1.3;
        right.position.x = open * 3.4;
        right.rotation.y = -open * 1.3;
        slash.position.y = open * 5.5;
        logo.position.set(view.x, view.y, 0);
        logo.scale.setScalar(view.fit);
        logo.rotation.set(Math.cos(ms / 1600) * 0.06, pointer * 0.6 + sway * 0.35 * (1 - open), 0);

        phone.visible = rise > 0.01 && end < 0.99;
        phone.scale.setScalar(view.scale);
        phone.position.set(view.x, view.y - 8 * (1 - rise) - end * 8, -end * 3);
        phone.rotation.set(-(1 - rise), -0.45 * pop + part(0.6, 0.74) * Math.PI * 2 - 0.7 * (1 - rise) + sway * 0.08 + pointer * 0.3, 0);
        screen.material.map = screens[now < 0.34 ? 0 : now < 0.67 ? 1 : now < 0.81 ? 2 : 3];
        layers.forEach((mesh, i) => {
          mesh.visible = pop > 0.01;
          mesh.position.z = 0.02 + pop * (0.55 + i * 0.35);
          mesh.position.x = pop * (i ? 0.2 : -0.2);
        });

        const next = now < 0.2 ? 0 : now < 0.67 ? 1 : now < 0.88 ? 2 : 3;
        if (next !== shown) {
          shown = next;
          setStep(next);
        }
        renderer.render(scene, camera);
      });
      setOn(true);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        observer.disconnect();
        themeWatch.disconnect();
        removeEventListener("pointermove", move);
        scene.traverse((o: any) => {
          o.geometry?.dispose();
          o.material?.dispose();
        });
        screens.forEach((t) => t.dispose());
        renderer.dispose();
      };
    })().catch((e) => console.warn("3D story unavailable", e));

    return () => {
      stopped = true;
      cleanup();
    };
  }, [key]);

  const active = (i: number) => (step === i ? "active" : undefined);

  return (
    <section ref={root} className={on ? "story on" : "story"}>
      <div className="story-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="container-luxe story-wrap">
          <div className="story-logo">
            <Logo size={200} />
          </div>
          <div className="story-text">
            <div className={active(0)}>
              <h1>We build our own products. We can build yours too.</h1>
              <p>ABDI X CODE is a creative technology studio in Bengaluru.</p>
              <Link to="/contact" className="home-btn">Start a project</Link>
            </div>
            <div className={active(1)}>
              <h2>Daily Money Journal</h2>
              <p>Spent money and forgot where? Write it down in seconds.</p>
              <a className="home-btn" href="/dmj">See the project</a>
            </div>
            <div className={active(2)}>
              <h2>Alipur AI</h2>
              <p>Community knowledge, with answers that show their sources.</p>
              <a className="home-btn" href="https://alipur.ai.studio">Open Alipur AI</a>
            </div>
            <div className={active(3)}>
              <h2>Your idea could be next.</h2>
              <p>Tell us what you need built.</p>
              <Link to="/contact" className="home-btn">Start a project</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
