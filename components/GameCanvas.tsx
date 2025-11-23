import React, { useMemo } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Circle, Ellipse, Defs, RadialGradient, Stop } from 'react-native-svg';
import { Entity } from '@/hooks/useGameEngine';
import { Colors, BorderRadius } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface GameCanvasProps {
  entities: Entity[];
  jesusFlash: number;
  width: number;
  height: number;
}

export function GameCanvas({ entities, jesusFlash, width, height }: GameCanvasProps) {
  const { theme } = useTheme();

  const jesusX = width * 0.88;
  const jesusY = height * 0.6;

  const bossEntity = useMemo(() => entities.find((e) => e.hostile && e.boss), [entities]);

  return (
    <View style={[styles.container, { width, height }]}>
      <Svg width={width} height={height} style={styles.svg}>
        <Defs>
          <RadialGradient id="bgGradient" cx="30%" cy="20%">
            <Stop offset="0%" stopColor="#20283b" stopOpacity="1" />
            <Stop offset="60%" stopColor="#05060a" stopOpacity="1" />
          </RadialGradient>
          <RadialGradient id="jesusHalo" cx="50%" cy="50%">
            <Stop offset="0%" stopColor="#ffffd2" stopOpacity={0.9 + jesusFlash} />
            <Stop offset="40%" stopColor="#ffffd2" stopOpacity={0.35 + jesusFlash * 0.5} />
            <Stop offset="100%" stopColor="#ffffd2" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        <Rect width={width} height={height} fill="url(#bgGradient)" />

        <Rect
          x={0}
          y={height * 0.65}
          width={width}
          height={height * 0.35}
          fill="rgba(10,12,20,0.8)"
        />

        {entities.map((e) => {
          const ex = e.x * width;
          const ey = e.y * height;
          const radius = e.radius * (width / 960);
          const darknessRatio = Math.max(0, e.darkness / e.maxDarkness);
          let baseAlpha = 0.3 + 0.7 * darknessRatio;
          if (e.flashTime > 0) baseAlpha = 0.2;

          return (
            <React.Fragment key={e.id}>
              {e.kind === 'person' ? (
                <>
                  <Circle
                    cx={ex}
                    cy={ey}
                    r={radius + 18}
                    fill={e.hostile ? `rgba(200,50,50,${0.55 * baseAlpha})` : `rgba(220,240,255,${0.75 * baseAlpha})`}
                  />
                  <Ellipse
                    cx={ex}
                    cy={ey + 4}
                    rx={radius * 0.75}
                    ry={radius}
                    fill={e.hostile ? `rgba(20,20,30,${baseAlpha})` : `rgba(24,30,46,${baseAlpha})`}
                  />
                  <Circle
                    cx={ex}
                    cy={ey - radius * 0.6}
                    r={radius * 0.55}
                    fill={e.hostile ? `rgba(20,20,30,${baseAlpha})` : `rgba(24,30,46,${baseAlpha})`}
                  />
                </>
              ) : (
                <>
                  <Circle
                    cx={ex}
                    cy={ey}
                    r={radius + 30 + (e.boss ? 30 : 0)}
                    fill={e.hostile ? `rgba(50,0,0,${0.7 * baseAlpha})` : `rgba(220,240,255,${0.75 * baseAlpha})`}
                  />
                  <Ellipse
                    cx={ex}
                    cy={ey}
                    rx={radius * 0.7}
                    ry={radius * (e.boss ? 2.0 : 1.4)}
                    fill={e.hostile ? `rgba(5,5,10,${Math.min(1, baseAlpha + 0.2)})` : `rgba(24,30,46,${baseAlpha})`}
                  />
                </>
              )}
            </React.Fragment>
          );
        })}

        <Circle cx={jesusX} cy={jesusY - 20} r={60} fill="url(#jesusHalo)" />
        <Ellipse cx={jesusX} cy={jesusY + 10} rx={18} ry={30} fill="#0b0f18" />
        <Circle cx={jesusX} cy={jesusY - 20} r={10} fill="#0b0f18" />
        <Rect x={jesusX - 30} y={jesusY - 5} width={60} height={50} fill="#151b2a" />
      </Svg>

      {bossEntity && (
        <View style={[styles.bossBar, { width: width * 0.27 }]}>
          <View style={[styles.bossBarBg, { backgroundColor: 'rgba(80,10,10,0.9)' }]}>
            <View
              style={[
                styles.bossBarFill,
                {
                  width: `${Math.max(0, (bossEntity.darkness / bossEntity.maxDarkness) * 100)}%`,
                  backgroundColor: 'rgba(230,230,230,0.9)',
                },
              ]}
            />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: '#2c3347',
    overflow: 'hidden',
    backgroundColor: '#05060a',
  },
  svg: {
    borderRadius: BorderRadius.md,
  },
  bossBar: {
    position: 'absolute',
    top: 20,
    alignSelf: 'center',
    height: 12,
  },
  bossBarBg: {
    width: '100%',
    height: '100%',
    borderRadius: 2,
    overflow: 'hidden',
  },
  bossBarFill: {
    height: '100%',
  },
});
