"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/*
  Aurora shader background (Three.js) — violet-indigo animated aurora
  as a full-viewport landing hero.
*/

// ── aurora shader (violet-tuned) ───────────────────────────────
const AURORA_FRAG = `
  uniform float iTime;
  uniform vec2 iResolution;

  #define NUM_OCTAVES 3

  float rand(vec2 n) {
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 ip = floor(p);
    vec2 u = fract(p);
    u = u * u * (3.0 - 2.0 * u);
    float res = mix(
      mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
      mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x),
      u.y
    );
    return res * res;
  }

  float fbm(vec2 x) {
    float v = 0.0;
    float a = 0.3;
    vec2 shift = vec2(100);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < NUM_OCTAVES; ++i) {
      v += a * noise(x);
      x = rot * x * 2.0 + shift;
      a *= 0.4;
    }
    return v;
  }

  void main() {
    vec2 p = ((gl_FragCoord.xy) - iResolution.xy * 0.5) / iResolution.y * mat2(6., -4., 4., 6.);

    float f = 2. + fbm(p + vec2(iTime * 5., 0.)) * .5;

    // blue/violet shooting stars (fewer)
    vec4 blue = vec4(0.);
    float blueIntensity = 0.;
    for (float i = 0.; i++ < 12.;) {
      vec2 v = p + cos(i * i + (iTime + p.x * .08) * .025 + i * vec2(13., 11.)) * 3.5;
      float tailNoise = fbm(v + vec2(iTime * .5, i)) * .3 * (1. - (i / 12.));
      vec4 col = vec4(
        .12 + .15 * sin(i * .25 + iTime * .4),
        .08 + .12 * cos(i * .3 + iTime * .5),
        .45 + .4 * sin(i * .4 + iTime * .3),
        1.
      );
      float contrib = exp(sin(i * i + iTime * .8))
        / length(max(v, vec2(v.x * f * .015, v.y * 1.5)));
      float thin = smoothstep(0., 1., i / 12.) * .6;
      float val = contrib * (1. + tailNoise * .8) * thin;
      blue += col * val;
      blueIntensity += val;
    }

    // red shooting stars (fewer)
    vec4 red = vec4(0.);
    float redIntensity = 0.;
    for (float i = 0.; i++ < 8.;) {
      vec2 v = p + cos(i * i * 1.3 + (iTime * 0.9 + p.x * .06) * .03 + i * vec2(17., 7.)) * 3.0;
      float tailNoise = fbm(v + vec2(iTime * .4, i + 50.)) * .25 * (1. - (i / 8.));
      vec4 col = vec4(
        .5 + .3 * sin(i * .3 + iTime * .35),
        .08 + .06 * cos(i * .4 + iTime * .45),
        .06 + .04 * sin(i * .2 + iTime * .3),
        1.
      );
      float contrib = exp(sin(i * i * 1.3 + iTime * .7))
        / length(max(v, vec2(v.x * f * .015, v.y * 1.5)));
      float thin = smoothstep(0., 1., i / 8.) * .5;
      float val = contrib * (1. + tailNoise * .8) * thin;
      red += col * val;
      redIntensity += val;
    }

    // normalize
    blue = tanh(pow(blue / 60., vec4(1.6)));
    red  = tanh(pow(red / 50., vec4(1.6)));
    blueIntensity = tanh(pow(blueIntensity / 60., 1.6));
    redIntensity  = tanh(pow(redIntensity / 50., 1.6));

    // collision: where both overlap, blue consumes red
    float consumption = smoothstep(0.02, 0.15, blueIntensity);
    red *= (1.0 - consumption * 0.85);

    // where collision happens, emit green glow
    float overlap = min(blueIntensity, redIntensity);
    float flare = smoothstep(0.005, 0.06, overlap);
    vec4 green = vec4(.1, .6, .3, 0.) * flare * 0.5;

    // combine
    vec4 o = blue * 1.3 + red * 0.9 + green;
    gl_FragColor = o;
  }
`;

const AURORA_VERT = `void main() { gl_Position = vec4(position, 1.0); }`;

export function AgentBattle({
  title = "ASGUARD",
  subtitle = "Adaptive AI Agent Security",
  description = "Protecting your AI agents from prompt injection, jailbreaks, and adversarial attacks.",
  children,
}: {
  title?: string;
  subtitle?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  const auroraRef = useRef<HTMLDivElement>(null);

  // ── Three.js aurora background ──
  useEffect(() => {
    const mount = auroraRef.current;
    if (!mount) return;

    const scene    = new THREE.Scene();
    const camera   = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width  = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        iTime:       { value: 0 },
        iResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      },
      vertexShader:   AURORA_VERT,
      fragmentShader: AURORA_FRAG,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh     = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      material.uniforms.iTime.value += 0.016;
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.iResolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
      material.dispose();
      geometry.dispose();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Aurora shader background */}
      <div ref={auroraRef} className="absolute inset-0" style={{ zIndex: 0 }} />

      {/* Text overlay */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-4 tracking-tighter">
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-violet-500/80">
              {title}
            </span>
          </h1>

          <p className="text-sm sm:text-base tracking-[0.3em] uppercase text-slate-500 mb-6">
            {subtitle}
          </p>

          <p className="text-slate-400/70 text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed">
            {description}
          </p>

          {children}
        </div>
      </div>
    </div>
  );
}
