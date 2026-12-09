import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text } from 'react-native';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_SPRINGS } from '../theme/motion';

/**
 * Smoothly emphasizes metric changes without altering calculated values or delaying display.
 */
export default function AnimatedMetricText({ value, style, numberOfLines = 1, adjustsFontSizeToFit = false }) {
  const reduceMotion = useReduceMotion();
  const prevValueRef = useRef(value);
  const [pulse] = useState(() => new Animated.Value(1));
  const animRef = useRef(null);

  useEffect(() => {
    if (prevValueRef.current === value) return;
    prevValueRef.current = value;
    animRef.current?.stop?.();
    if (reduceMotion) {
      pulse.setValue(1);
      return;
    }

    pulse.setValue(0.92);
    const anim = Animated.spring(pulse, {
      toValue: 1,
      ...MOTION_SPRINGS.metricPulse,
    });
    animRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [value, reduceMotion, pulse]);

  return (
    <Animated.View style={!reduceMotion ? { transform: [{ scale: pulse }] } : undefined}>
      <Text
        style={style}
        numberOfLines={numberOfLines}
        adjustsFontSizeToFit={adjustsFontSizeToFit}
      >
        {value}
      </Text>
    </Animated.View>
  );
}
