import { useEffect, useRef } from "react";

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return;

    // Compile Shader helper
    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compilation error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    // Vertex Shader
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader
    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      varying vec2 v_texCoord;
      void main() {
        vec2 uv = v_texCoord;
        vec2 p = (uv - 0.5) * 2.0;
        p.x *= u_resolution.x / u_resolution.y;
        vec3 bg = vec3(0.015, 0.015, 0.018); // Super dark sophisticated background
        vec3 cyan = vec3(0.0, 0.95, 1.0); // Cyan #00f2ff
        vec3 purple = vec3(0.44, 0.0, 1.0); // Purple #7000ff
        float t = u_time * 0.3;
        
        // Fluid noise computation
        float noise = sin(p.x * 2.0 + t) * cos(p.y * 3.0 - t * 0.8);
        noise += sin(p.y * 2.5 + t * 1.2) * cos(p.x * 1.8 - t);
        
        float lines = sin(noise * 12.0 + t);
        float mask = smoothstep(0.88, 1.0, lines);
        
        // Mouse coordinate processing
        vec2 m = u_mouse / u_resolution;
        m = (m - 0.5) * 2.0;
        m.x *= u_resolution.x / u_resolution.y;
        
        float dist = length(p - m);
        float glow = 0.04 / (dist + 0.25);
        
        // Dynamic blending
        vec3 accent = mix(cyan, purple, (p.x * 0.5 + 0.5));
        vec3 color = mix(bg, accent * 0.09, mask);
        color += accent * glow * 0.4;
        
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    // Create Program
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program linking error:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Buffer Setup
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform Locations
    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    // Interaction values
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let currentMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = window.innerHeight - e.clientY; // Flip Y for WebGL coordinates
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation frame tracking
    let animId: number;

    const render = (time: number) => {
      // Lerp mouse coordinates to smooth movement
      currentMouse.x += (mouse.x - currentMouse.x) * 0.08;
      currentMouse.y += (mouse.y - currentMouse.y) * 0.08;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, time * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animId = requestAnimationFrame(render);
    };

    render(0);

    // Sync Dimensions using ResizeObserver for bulletproof container responsive tracking
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      canvas.width = width;
      canvas.height = height;
    });

    resizeObserver.observe(canvas.parentElement || document.body);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="shader-canvas-ANIMATION_15"
      className="block w-full h-full pointer-events-none"
    />
  );
}
