import { useAnimalIdle } from './useAnimalIdle'

interface FarmAnimalProps {
  position: [number, number, number]
  kind?: 'cow' | 'hen'
  rotation?: number
}

/** Stylized hen (poultry) or legacy cow placeholder. Hens use subtle pecking idle. */
export function FarmAnimal({ position, kind = 'cow', rotation = 0 }: FarmAnimalProps) {
  const isHen = kind === 'hen'
  const scale = isHen ? 0.38 : 1
  const bodyColor = kind === 'cow' ? '#f0eee3' : '#b77a43'
  const legColor = kind === 'cow' ? '#4c493f' : '#a66b2f'
  const phase = position[0] * 0.37 + position[2] * 0.51
  const idle = useAnimalIdle({
    baseYaw: rotation,
    phase,
    intensity: isHen ? 1.05 : 0.8,
    eatPitch: isHen ? 0.2 : 0.09,
    eatSpeed: isHen ? 0.38 : 0.2,
  })

  return (
    <group position={position} scale={scale}>
      <group ref={idle}>
        <mesh position={[0, 0.72, 0]} castShadow>
          <sphereGeometry args={[isHen ? 0.42 : 0.72, 16, 12]} />
          <meshStandardMaterial color={bodyColor} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.78, 0.62]} castShadow>
          <sphereGeometry args={[isHen ? 0.22 : 0.34, 12, 10]} />
          <meshStandardMaterial color={bodyColor} roughness={0.88} />
        </mesh>
        {isHen ? (
          <>
            {[-1, 1].map(side => (
              <mesh key={'wing-' + side} position={[side * 0.34, 0.78, -0.02]} rotation={[0, 0, side * 0.18]} scale={[0.52, 0.72, 0.28]} castShadow>
                <sphereGeometry args={[0.42, 10, 8]} />
                <meshStandardMaterial color="#986039" roughness={0.9} />
              </mesh>
            ))}
            {[-1, 0, 1].map(i => (
              <mesh key={'tail-' + i} position={[i * 0.13, 0.91, -0.43]} rotation={[0.28, 0, i * 0.22]}>
                <coneGeometry args={[0.12, 0.5, 7]} />
                <meshStandardMaterial color="#85552f" />
              </mesh>
            ))}
            <mesh position={[0, 1.19, 0.63]}><sphereGeometry args={[0.12, 8, 7]} /><meshStandardMaterial color="#b63f32" /></mesh>
            <mesh position={[0, 1.31, 0.63]}><coneGeometry args={[0.09, 0.22, 6]} /><meshStandardMaterial color="#c84c3d" /></mesh>
            <mesh position={[0, 0.66, 0.85]}><coneGeometry args={[0.09, 0.24, 6]} /><meshStandardMaterial color="#d3a13e" /></mesh>
            <mesh position={[0, 0.57, 0.72]}><sphereGeometry args={[0.065, 8, 6]} /><meshStandardMaterial color="#b63f32" /></mesh>
            {[-1, 1].map(side => (
              <group key={'hen-eye-' + side}>
                <mesh position={[side * 0.17, 0.84, 0.79]}><sphereGeometry args={[0.045, 8, 6]} /><meshStandardMaterial color="#f4e7cb" /></mesh>
                <mesh position={[side * 0.18, 0.84, 0.824]}><sphereGeometry args={[0.022, 8, 6]} /><meshStandardMaterial color="#211e19" /></mesh>
              </group>
            ))}
            {[-1, 1].map(side => (
              <group key={'hen-leg-' + side} position={[side * 0.16, 0.28, 0.05]}>
                <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.035, 0.035, 0.28, 7]} /><meshStandardMaterial color="#b77b35" /></mesh>
                <mesh position={[0, -0.25, 0.1]}><boxGeometry args={[0.22, 0.045, 0.24]} /><meshStandardMaterial color="#b77b35" /></mesh>
              </group>
            ))}
          </>
        ) : (
          <>
            {[-0.42, 0.42].flatMap(x => [-0.38, 0.38].map(z => (
              <group key={'leg-' + x + '-' + z} position={[x, 0.28, z]}>
                <mesh castShadow><cylinderGeometry args={[0.075, 0.09, 0.55, 8]} /><meshStandardMaterial color={legColor} /></mesh>
                <mesh position={[0, -0.27, 0.025]}><boxGeometry args={[0.17, 0.12, 0.2]} /><meshStandardMaterial color="#292923" /></mesh>
              </group>
            )))}
            {[-1, 1].map(side => (
              <group key={'head-detail-' + side}>
                <mesh position={[side * 0.43, 1.02, 0.52]} rotation={[0, 0, side * 0.55]} scale={[1, 0.55, 0.65]}>
                  <sphereGeometry args={[0.22, 10, 8]} /><meshStandardMaterial color="#eee5d7" />
                </mesh>
                <mesh position={[side * 0.17, 0.9, 0.91]}><sphereGeometry args={[0.055, 8, 6]} /><meshStandardMaterial color="#f5eee0" /></mesh>
                <mesh position={[side * 0.18, 0.9, 0.953]}><sphereGeometry args={[0.027, 8, 6]} /><meshStandardMaterial color="#211e19" /></mesh>
              </group>
            ))}
            <mesh position={[0, 0.69, 1]} scale={[1, 0.68, 0.5]}><sphereGeometry args={[0.27, 12, 8]} /><meshStandardMaterial color="#d7b8a9" /></mesh>
            {[-1, 1].map(side => (
              <mesh key={'cow-horn-' + side} position={[side * 0.24, 1.13, 0.52]} rotation={[0.1, 0, side * 0.45]}>
                <coneGeometry args={[0.075, 0.3, 7]} /><meshStandardMaterial color="#d9cdb5" />
              </mesh>
            ))}
            <mesh position={[-0.42, 0.91, -0.2]} scale={[0.34, 0.42, 0.12]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#30302d" /></mesh>
            <mesh position={[0.43, 0.57, 0.08]} scale={[0.25, 0.32, 0.12]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#30302d" /></mesh>
            <mesh position={[0, 0.95, -0.82]} rotation={[0.2, 0, 0.2]}><cylinderGeometry args={[0.035, 0.035, 0.65, 7]} /><meshStandardMaterial color="#51483e" /></mesh>
            <mesh position={[0, 0.62, -1.13]}><sphereGeometry args={[0.11, 8, 6]} /><meshStandardMaterial color="#51483e" /></mesh>
          </>
        )}
      </group>
    </group>
  )
}
