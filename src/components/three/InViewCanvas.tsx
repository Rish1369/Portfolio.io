import React, { useEffect, useRef, useState } from 'react';
import { Canvas, type CanvasProps } from '@react-three/fiber';

function hasWebGLSupport(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

interface InViewCanvasProps extends Omit<CanvasProps, 'children'> {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}

export const InViewCanvas: React.FC<InViewCanvasProps> = ({
  children,
  fallback = null,
  className = '',
  ...canvasProps
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [canRender, setCanRender] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const supported = hasWebGLSupport();

    const update = () => setCanRender(supported && !reduced.matches);
    update();
    reduced.addEventListener('change', update);

    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      reduced.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '240px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className={className}>
      {canRender && inView ? (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={tabVisible ? 'always' : 'never'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          {...canvasProps}
        >
          {children}
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
};
