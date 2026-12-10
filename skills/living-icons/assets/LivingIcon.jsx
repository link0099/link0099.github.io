import React, {forwardRef, useEffect, useImperativeHandle, useRef} from 'react';
import './living-icon.js';

export const LivingIcon = forwardRef(function LivingIcon(
  {icon, state, size, theme, label, action, reduced, decorative, motion, onActivate, ...props},
  forwardedRef,
) {
  const ref = useRef(null);
  const latest = useRef(onActivate);
  useImperativeHandle(forwardedRef, () => ref.current, []);
  useEffect(() => { latest.current = onActivate; }, [onActivate]);
  useEffect(() => {
    const node = ref.current;
    const handler = event => latest.current?.(event.detail, event);
    node.addEventListener('living-activate', handler);
    return () => node.removeEventListener('living-activate', handler);
  }, []);
  useEffect(() => { ref.current.motion = motion ?? {}; }, [motion]);
  const flags = {};
  if (!decorative && (action ?? Boolean(onActivate))) flags.action = '';
  if (reduced) flags.reduced = '';
  if (decorative) flags.decorative = '';
  return <living-icon {...props} ref={ref} icon={icon} state={state} size={size}
    theme={theme} label={label} {...flags} />;
});
