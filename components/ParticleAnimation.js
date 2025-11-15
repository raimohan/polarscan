import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

const Particle = ({ delay, left }) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    const animate = () => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: -10,
              duration: 8000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(opacity, {
                toValue: 0.6,
                duration: 800,
                useNativeDriver: true,
              }),
              Animated.timing(opacity, {
                toValue: 0.8,
                duration: 3200,
                useNativeDriver: true,
              }),
              Animated.timing(opacity, {
                toValue: 0.4,
                duration: 3200,
                useNativeDriver: true,
              }),
              Animated.timing(opacity, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
              }),
            ]),
            Animated.timing(translateX, {
              toValue: Math.random() > 0.5 ? 20 : -15,
              duration: 8000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0.5,
                duration: 4000,
                useNativeDriver: true,
              }),
            ]),
          ]),
        ])
      ).start();
    };

    animate();
  }, [delay, translateY, opacity, translateX, scale]);

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: `${left}%`,
          transform: [{ translateY }, { translateX }, { scale }],
          opacity,
        },
      ]}
    />
  );
};

export default function ParticleAnimation() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: i * 400,
    left: (i * 5) + (Math.random() * 5),
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((particle) => (
        <Particle key={particle.id} delay={particle.delay} left={particle.left} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    shadowColor: 'rgba(147, 197, 253, 0.4)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
});
