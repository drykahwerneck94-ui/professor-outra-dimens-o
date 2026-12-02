import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js'

export default function ARExperience({ onFinish }) {
  const containerRef = useRef(null)
  const [status, setStatus] = useState('Preparando a câmera…')
  const [error, setError] = useState('')

  useEffect(() => {
    let mindar, active = true
    async function start() {
      try {
        mindar = new MindARThree({
          container: containerRef.current,
          imageTargetSrc: '/markers/portal.mind',
          maxTrack: 1,
          uiLoading: 'no',
          uiScanning: 'no',
          uiError: 'no'
        })
        const { renderer, scene, camera } = mindar
        const anchor = mindar.addAnchor(0)

        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.48, 0.045, 16, 100),
          new THREE.MeshBasicMaterial({ color: 0x16cfff })
        )
        const core = new THREE.Mesh(
          new THREE.CircleGeometry(0.40, 64),
          new THREE.MeshBasicMaterial({ color: 0x3424a8, side: THREE.DoubleSide })
        )
        anchor.group.add(core, ring)
        anchor.onTargetFound = () => { if (active) setStatus('Portal encontrado! Toque em continuar.') }
        anchor.onTargetLost = () => { if (active) setStatus('Procure o símbolo de portal na caneca.') }

        await mindar.start()
        if (!active) return
        renderer.setAnimationLoop(() => {
          ring.rotation.z += 0.012
          core.rotation.z -= 0.004
          renderer.render(scene, camera)
        })
        setStatus('Aponte a câmera para o símbolo de portal.')
      } catch (e) {
        setError('Não foi possível iniciar a câmera. Confira a permissão e abra o site por HTTPS.')
        console.error(e)
      }
    }
    start()
    return () => {
      active = false
      if (mindar) {
        mindar.renderer.setAnimationLoop(null)
        mindar.stop()
      }
    }
  }, [])

  return <div className="ar-wrap">
    <div ref={containerRef} className="ar-camera" />
    <p className="status">{error || status}</p>
    <button className="primary" onClick={onFinish}>CONTINUAR MISSÃO →</button>
    <small>Protótipo: a experiência visual será ativada quando o marcador .mind estiver instalado.</small>
  </div>
}
