import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { addAfterEffect, Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, OrbitControls, RoundedBox } from '@react-three/drei'
import { MathUtils, type Group } from 'three'
import { useMedia } from '../motion'
import type { SkillGroup } from '../data/profile'

const orange = '#ff5c35'

function Surface({ accent = false }) {
  return <meshStandardMaterial color={accent ? orange : '#858b91'} metalness={0.72}
    roughness={0.24} emissive={accent ? '#851801' : '#0c0c0d'} />
}

type Category = SkillGroup['id']

function Geometry({ category, compact }: { category: Category, compact: boolean }) {
  if (category === 'languages') {
    return (
      <group rotation={[0, 0, -0.4]}>
        {[-0.85, 0, 0.85].map(y => (
          <RoundedBox key={y} args={[2.6, 0.55, 0.85]} radius={0.14} position-y={y} rotation-y={y * 0.85}>
            <Surface accent={y === 0} />
          </RoundedBox>
        ))}
      </group>
    )
  }
  if (category === 'frontend') {
    return (
      <mesh>
        <torusKnotGeometry args={[1.05, 0.32, compact ? 96 : 180, compact ? 18 : 32, 2, 3]} />
        <Surface />
      </mesh>
    )
  }
  if (category === 'backend' || category === 'databases') {
    return (
      <group rotation={[0.35, 0, 0]}>
        {[-1.2, -0.6, 0, 0.6, 1.2].map((y, i) => (
          <mesh key={y} position-y={y} rotation-y={i * 0.15}>
            <cylinderGeometry args={[1.25, 1.25, 0.42, category === 'backend' ? 6 : compact ? 32 : 64]} />
            <Surface accent={i === 2} />
          </mesh>
        ))}
      </group>
    )
  }
  if (category === 'mobile') {
    return (
      <group rotation={[0.2, 0, -0.36]}>
        <RoundedBox args={[1.7, 3.1, 0.28]} radius={0.13}><Surface /></RoundedBox>
        <RoundedBox args={[1.53, 2.93, 0.3]} radius={0.14}><Surface accent /></RoundedBox>
      </group>
    )
  }
  if (category === 'ai') {
    return (
      <>
        <mesh><icosahedronGeometry args={[0.83, 1]} /><Surface accent /></mesh>
        {[0, 1, 2].map(i => (
          <mesh key={i} rotation={[i * Math.PI / 3, 0.55, 0]}>
            <torusGeometry args={[1.62, 0.07, compact ? 10 : 20, compact ? 60 : 100]} /><Surface />
          </mesh>
        ))}
      </>
    )
  }
  if (category === 'fundamentals') {
    return (
      <group rotation={[0.3, 0.5, 0]}>
        <mesh><octahedronGeometry args={[0.95]} /><Surface accent /></mesh>
        {[-1, 1].map(side => (
          <mesh key={side} position-y={side * 1.1} scale={[1.25, 0.52, 1.25]}>
            <octahedronGeometry args={[1.12]} /><Surface />
          </mesh>
        ))}
      </group>
    )
  }
  if (category === 'cloud') {
    return (
      <group rotation={[0.15, 0, -0.2]}>
        <mesh position-y={0.35}><sphereGeometry args={[1.02, 32, 24]} /><Surface /></mesh>
        <mesh position={[-0.95, -0.22, 0]}><sphereGeometry args={[0.72, 32, 24]} /><Surface /></mesh>
        <mesh position={[0.98, -0.12, 0]}><sphereGeometry args={[0.82, 32, 24]} /><Surface /></mesh>
        <mesh position-y={-0.55} scale={[1.45, 0.42, 0.75]}>
          <sphereGeometry args={[1, 32, 24]} /><Surface accent />
        </mesh>
      </group>
    )
  }
  return (
    <>
      <mesh><dodecahedronGeometry args={[1.52, 0]} /><Surface /></mesh>
      <mesh><dodecahedronGeometry args={[1.65, 0]} /><meshBasicMaterial color={orange} wireframe /></mesh>
    </>
  )
}

function Model({ category, draggable, active }: { category: Category, draggable: boolean, active: boolean }) {
  const model = useRef<Group>(null)
  const [shown, setShown] = useState(category)
  const settling = useRef(1.8)
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => {
    invalidate()
  }, [category, active, invalidate])
  useFrame(({ pointer, invalidate }, delta) => {
    const group = model.current
    if (!group || !active) return
    const dt = Math.min(delta, 0.05)
    const changing = category !== shown
    const scale = MathUtils.damp(group.scale.x, changing ? 0.1 : 1, changing ? 14 : 8, dt)
    group.scale.setScalar(scale)
    if (changing && scale < 0.24) {
      setShown(category)
      settling.current = 1.8
    }
    const tilt = draggable ? pointer.y * 0.14 : 0
    group.rotation.x = MathUtils.damp(group.rotation.x, 0.35 - tilt, 4, dt)
    group.rotation.z = MathUtils.damp(group.rotation.z, 0.15 + (draggable ? pointer.x * 0.12 : 0), 4, dt)
    group.rotation.y += dt * (changing ? 2.3 : 0.32)
    settling.current -= dt
    if (draggable || changing || settling.current > 0) invalidate()
  })
  return (
    <Float speed={1.35} rotationIntensity={0.35} floatIntensity={0.35}>
      <group ref={model} rotation={[0.35, 0, 0.15]}>
        <Geometry category={shown} compact={!draggable} />
      </group>
    </Float>
  )
}

type SculptureProps = {
  category: Category
  active: boolean
  onPaint: (painted: boolean) => void
}

function Scene({ category, active, draggable, onPaint }: SculptureProps & { draggable: boolean }) {
  const gl = useThree(state => state.gl)
  const invalidate = useThree(state => state.invalidate)
  const pointer = useThree(state => state.pointer)
  useLayoutEffect(() => {
    const canvas = gl.domElement
    let waiting = true
    // A mounted canvas can still be empty while the renderer initializes.
    const unsubscribe = addAfterEffect(() => {
      if (!waiting || gl.info.render.calls === 0 || gl.getContext().isContextLost()) return
      waiting = false
      onPaint(true)
    })
    const onLost = (event: Event) => {
      event.preventDefault()
      waiting = false
      onPaint(false)
    }
    const onRestored = () => {
      waiting = true
      invalidate()
    }
    const reset = () => pointer.set(0, 0)
    canvas.addEventListener('pointerleave', reset)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    return () => {
      unsubscribe()
      canvas.removeEventListener('pointerleave', reset)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      onPaint(false)
    }
  }, [gl, pointer, onPaint, invalidate])
  return (
    <>
      <ambientLight intensity={0.58} />
      <directionalLight position={[3, 5, 4]} intensity={4.5} />
      <directionalLight position={[-4, 3, -4]} color="#d8e4ff" intensity={2.2} />
      <pointLight position={[-3, -1, 2]} color={orange} intensity={48} />
      <pointLight position={[2, 2, -2]} color="#ff916f" intensity={60} />
      <Model category={category} draggable={draggable} active={active} />
      {draggable && <OrbitControls enableZoom={false} enablePan={false} enableDamping rotateSpeed={0.65} />}
    </>
  )
}

export default function Sculpture(props: SculptureProps) {
  const draggable = useMedia('(hover: hover) and (pointer: fine)')
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 42 }} frameloop="demand" resize={{ scroll: false }}
      dpr={[1, draggable ? 1.5 : 1.15]} gl={{ antialias: true, alpha: true }}>
      <Scene {...props} draggable={draggable} />
    </Canvas>
  )
}
