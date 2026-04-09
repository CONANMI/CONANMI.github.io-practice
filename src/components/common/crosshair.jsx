import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const lerp = (a, b, n) => (1 - n) * a + n * b

const getMousePos = (e, container) => {
  if (container) {
    const bounds = container.getBoundingClientRect()
    return {
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    }
  }
  return { x: e.clientX, y: e.clientY }
}

function Crosshair({ color = '#003366', containerRef = null }) {
  const hasContainer = Boolean(containerRef)
  const lineHorizontalRef = useRef(null)
  const lineVerticalRef = useRef(null)
  const filterXRef = useRef(null)
  const filterYRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    const target = containerRef?.current || window

    const renderedStyles = {
      tx: { previous: 0, current: 0, amt: 0.15 },
      ty: { previous: 0, current: 0, amt: 0.15 },
    }

    const showLines = () => {
      gsap.to([lineHorizontalRef.current, lineVerticalRef.current], {
        duration: 0.3,
        opacity: 1,
      })
    }

    const hideLines = () => {
      gsap.to([lineHorizontalRef.current, lineVerticalRef.current], {
        duration: 0.2,
        opacity: 0,
      })
    }

    const handleMouseMove = (ev) => {
      mouseRef.current = getMousePos(ev, containerRef?.current)

      if (containerRef?.current) {
        const bounds = containerRef.current.getBoundingClientRect()
        const outside =
          ev.clientX < bounds.left ||
          ev.clientX > bounds.right ||
          ev.clientY < bounds.top ||
          ev.clientY > bounds.bottom

        if (outside) {
          hideLines()
        } else {
          showLines()
        }
      }
    }

    const render = () => {
      renderedStyles.tx.current = mouseRef.current.x
      renderedStyles.ty.current = mouseRef.current.y

      renderedStyles.tx.previous = lerp(
        renderedStyles.tx.previous,
        renderedStyles.tx.current,
        renderedStyles.tx.amt,
      )
      renderedStyles.ty.previous = lerp(
        renderedStyles.ty.previous,
        renderedStyles.ty.current,
        renderedStyles.ty.amt,
      )

      gsap.set(lineVerticalRef.current, { x: renderedStyles.tx.previous })
      gsap.set(lineHorizontalRef.current, { y: renderedStyles.ty.previous })

      rafRef.current = requestAnimationFrame(render)
    }

    gsap.set([lineHorizontalRef.current, lineVerticalRef.current], { opacity: 0 })

    const onMouseMove = () => {
      renderedStyles.tx.previous = renderedStyles.tx.current = mouseRef.current.x
      renderedStyles.ty.previous = renderedStyles.ty.current = mouseRef.current.y

      gsap.to([lineHorizontalRef.current, lineVerticalRef.current], {
        duration: 0.9,
        ease: 'power3.out',
        opacity: 1,
      })

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(render)
      }

      target.removeEventListener('mousemove', onMouseMove)
    }

    const primitiveValues = { turbulence: 0 }
    const tl = gsap
      .timeline({
        paused: true,
        onStart: () => {
          if (lineHorizontalRef.current && lineVerticalRef.current) {
            lineHorizontalRef.current.style.filter = 'url(#filter-noise-x)'
            lineVerticalRef.current.style.filter = 'url(#filter-noise-y)'
          }
        },
        onUpdate: () => {
          if (filterXRef.current && filterYRef.current) {
            filterXRef.current.setAttribute(
              'baseFrequency',
              String(primitiveValues.turbulence),
            )
            filterYRef.current.setAttribute(
              'baseFrequency',
              String(primitiveValues.turbulence),
            )
          }
        },
        onComplete: () => {
          if (lineHorizontalRef.current && lineVerticalRef.current) {
            lineHorizontalRef.current.style.filter = 'none'
            lineVerticalRef.current.style.filter = 'none'
          }
        },
      })
      .to(primitiveValues, {
        duration: 0.5,
        ease: 'power1',
        startAt: { turbulence: 1 },
        turbulence: 0,
      })

    const enter = () => tl.restart()
    const leave = () => {
      tl.progress(1)
      tl.pause(0)
    }

    const links = containerRef?.current
      ? containerRef.current.querySelectorAll('a')
      : document.querySelectorAll('a')

    target.addEventListener('mousemove', handleMouseMove)
    target.addEventListener('mousemove', onMouseMove)
    links.forEach((link) => {
      link.addEventListener('mouseenter', enter)
      link.addEventListener('mouseleave', leave)
    })

    return () => {
      target.removeEventListener('mousemove', handleMouseMove)
      target.removeEventListener('mousemove', onMouseMove)
      links.forEach((link) => {
        link.removeEventListener('mouseenter', enter)
        link.removeEventListener('mouseleave', leave)
      })
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      tl.kill()
    }
  }, [containerRef])

  return (
    <div
      style={{
        position: hasContainer ? 'absolute' : 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10000,
      }}
    >
      <svg
        style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <filter id="filter-noise-x">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.000001"
              numOctaves="1"
              ref={filterXRef}
            />
            <feDisplacementMap in="SourceGraphic" scale="40" />
          </filter>
          <filter id="filter-noise-y">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.000001"
              numOctaves="1"
              ref={filterYRef}
            />
            <feDisplacementMap in="SourceGraphic" scale="40" />
          </filter>
        </defs>
      </svg>
      <div
        ref={lineHorizontalRef}
        style={{
          position: 'absolute',
          width: '100%',
          height: '1px',
          background: color,
          pointerEvents: 'none',
          transform: 'translateY(50%)',
          opacity: 0,
        }}
      />
      <div
        ref={lineVerticalRef}
        style={{
          position: 'absolute',
          height: '100%',
          width: '1px',
          background: color,
          pointerEvents: 'none',
          transform: 'translateX(50%)',
          opacity: 0,
        }}
      />
    </div>
  )
}

export default Crosshair
