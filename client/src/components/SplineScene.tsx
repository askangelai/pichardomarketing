import { useState, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export default function SplineScene({ scene, className = "" }: SplineSceneProps) {
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamically load the official Spline Viewer script if not already present
    const scriptId = "spline-viewer-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "module";
      script.src = "https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js";
      document.head.appendChild(script);
    }

    let viewer: HTMLElement | null = null;

    // Programmatically create and append the spline-viewer to bypass TypeScript JSX validation completely
    if (containerRef.current) {
      containerRef.current.innerHTML = ""; // Clear existing
      viewer = document.createElement("spline-viewer");
      viewer.setAttribute("url", scene);
      viewer.style.width = "100%";
      viewer.style.height = "100%";
      viewer.style.display = "block";
      viewer.style.pointerEvents = "auto"; // Explicitly allow pointer events on the viewer element itself
      containerRef.current.appendChild(viewer);
    }

    // Function to remove the "Built with Spline" watermark logo by injecting CSS into its Shadow DOM
    const removeWatermarkAndFixEvents = () => {
      if (viewer && viewer.shadowRoot) {
        try {
          // 1. Inject custom styles to hide logo and ensure pointer events work on canvas
          const style = document.createElement("style");
          style.textContent = `
            #logo, 
            .spline-watermark, 
            a[href*="spline.design"], 
            #shadow-root a,
            [style*="position: absolute; bottom: 10px; right: 10px;"],
            [style*="position: absolute; bottom: 10px; right: 10px; pointer-events: auto;"] {
              display: none !important;
              opacity: 0 !important;
              visibility: hidden !important;
              pointer-events: none !important;
            }
            canvas {
              pointer-events: auto !important;
            }
          `;
          viewer.shadowRoot.appendChild(style);

          // 2. Explicitly force pointer-events: auto on the canvas inside shadowRoot
          const canvas = viewer.shadowRoot.querySelector("canvas");
          if (canvas) {
            canvas.style.pointerEvents = "auto";
          }
        } catch (err) {
          console.error("Failed to inject shadow DOM watermark remover:", err);
        }
      }
    };

    // Try to remove watermark and fix events immediately and at intervals as the model loads
    const interval = setInterval(removeWatermarkAndFixEvents, 100);

    const timer = setTimeout(() => {
      setLoaded(true);
      removeWatermarkAndFixEvents();
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [scene]);

  return (
    <div className={`relative w-full h-full min-h-[300px] overflow-hidden ${className}`}>
      {/* Loading Skeleton */}
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-transparent z-10">
          <Loader2 className="h-8 w-8 text-white animate-spin mb-4" />
          <p className="text-xs font-mono text-white/40 uppercase tracking-widest animate-pulse">
            Loading Interactive 3D Core...
          </p>
        </div>
      )}

      {/* Container for the programmatically appended spline-viewer */}
      <div 
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
        style={{ pointerEvents: "auto" }} // Explicitly enable pointer-events on container
      />
    </div>
  );
}
