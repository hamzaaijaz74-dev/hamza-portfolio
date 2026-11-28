import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const BLUE = '#2563FF'
const GLOW = '#4DA3FF'

function Glass({ color = '#a9c8ff' }: { color?: string }) {
  return (
    <meshPhysicalMaterial
      color={color}
      transmission={1}
      thickness={1.2}
      roughness={0.06}
      ior={1.35}
      clearcoat={1}
      clearcoatRoughness={0.1}
      envMapIntensity={1.6}
      attenuationColor="#2563FF"
      attenuationDistance={2.5}
    />
  )
}

function RobotModel() {
  const group = useRef<THREE.Group>(null!)
  const head = useRef<THREE.Group>(null!)
  const eyes = useRef<THREE.Group>(null!)
  const rings = useRef<THREE.Group>(null!)
  const ant = useRef<THREE.Mesh>(null!)

  useFrame(({ pointer, clock }, dt) => {
    const t = clock.getElapsedTime()
    const scroll = Math.min(window.scrollY / window.innerHeight, 3)
    const L = THREE.MathUtils.lerp

    // head follows mouse
    head.current.rotation.y = L(head.current.rotation.y, pointer.x * 0.55, 0.06)
    head.current.rotation.x = L(head.current.rotation.x, -pointer.y * 0.3, 0.06)
    // eyes slide toward the pointer
    eyes.current.position.x = L(eyes.current.position.x, pointer.x * 0.16, 0.1)
    eyes.current.position.y = L(eyes.current.position.y, pointer.y * 0.1, 0.1)

    // idle float + scroll-linked motion
    group.current.position.y = Math.sin(t * 1.2) * 0.12 - scroll * 0.5
    group.current.position.x = L(group.current.position.x, scroll * 0.9, 0.05)
    group.current.rotation.y = scroll * 1.1
    const s = Math.max(0.55, 1 - scroll * 0.18)
    group.current.scale.setScalar(L(group.current.scale.x, s, 0.08))

    rings.current.rotation.z += dt * 0.5
    rings.current.rotation.x = Math.sin(t * 0.5) * 0.4
    ant.current.scale.setScalar(1 + Math.sin(t * 4) * 0.12)
  })

  return (
    <group ref={group}>
      <group ref={head}>
        {/* head shell */}
        <RoundedBox args={[2.3, 1.85, 1.9]} radius={0.5} smoothness={6}>
          <Glass />
        </RoundedBox>
        {/* dark visor */}
        <RoundedBox args={[1.85, 0.8, 0.5]} radius={0.25} smoothness={4} position={[0, 0.05, 0.62]}>
          <meshStandardMaterial color="#02040a" metalness={0.9} roughness={0.15} />
        </RoundedBox>
        {/* eyes */}
        <group ref={eyes} position={[0, 0.05, 0.9]}>
          {[-0.45, 0.45].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <capsuleGeometry args={[0.13, 0.2, 8, 16]} />
              <meshStandardMaterial color={GLOW} emissive={GLOW} emissiveIntensity={4} toneMapped={false} />
            </mesh>
          ))}
        </group>
        {/* inner core */}
        <mesh position={[0, -0.1, -0.1]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
        {/* ears */}
        {[-1.3, 1.3].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.28, 0.25, 8, 16]} />
            <Glass color="#7fb0ff" />
          </mesh>
        ))}
        {/* antenna */}
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.55, 12]} />
          <meshStandardMaterial color="#cfe0ff" metalness={1} roughness={0.2} />
        </mesh>
        <mesh ref={ant} position={[0, 1.55, 0]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial color={GLOW} emissive={GLOW} emissiveIntensity={4} toneMapped={false} />
        </mesh>
      </group>

      {/* neck + shoulders */}
      <mesh position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.35, 0.45, 0.5, 24]} />
        <meshStandardMaterial color="#0b1020" metalness={0.9} roughness={0.25} />
      </mesh>
      <RoundedBox args={[3.1, 0.9, 1.5]} radius={0.4} smoothness={5} position={[0, -1.95, 0]}>
        <Glass color="#8fb6ff" />
      </RoundedBox>

      {/* orbiting rings */}
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.1, 0.012, 16, 160]} />
          <meshStandardMaterial color={GLOW} emissive={GLOW} emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.5, 0]} scale={1.18}>
          <torusGeometry args={[2.1, 0.008, 16, 160]} />
          <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

export default function Robot() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.2, 7], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} intensity={60} color={GLOW} />
      <pointLight position={[-4, -2, 3]} intensity={40} color={BLUE} />
      <RobotModel />
      <Sparkles count={70} scale={[9, 6, 4]} size={3} speed={0.4} color={GLOW} />
      {/* custom environment so no external HDR download is needed */}
      <Environment resolution={256}>
        <color attach="background" args={['#05070D']} />
        <Lightformer form="rect" intensity={4} color="#4DA3FF" position={[0, 4, -4]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[-5, 1, 2]} scale={[2, 6, 1]} />
        <Lightformer form="rect" intensity={3} color="#2563FF" position={[5, 0, 2]} scale={[2, 6, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, -3, 3]} scale={4} />
      </Environment>
    </Canvas>
  )
}
