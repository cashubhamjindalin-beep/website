import useInView from '../hooks/useInView'

const directionMap = {
  up: (distance) => `translate3d(0, ${distance}px, 0)`,
  down: (distance) => `translate3d(0, -${distance}px, 0)`,
  left: (distance) => `translate3d(${distance}px, 0, 0)`,
  right: (distance) => `translate3d(-${distance}px, 0, 0)`,
  none: () => 'none',
}

function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 650,
  distance = 16,
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  className = '',
  as: Component = 'div',
  style,
  ...props
}) {
  const { ref, isInView } = useInView({ threshold, rootMargin, once })
  const fromTransform = (directionMap[direction] || directionMap.up)(distance)

  return (
    <Component
      ref={ref}
      className={`reveal-base${isInView ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
      style={{
        ...style,
        '--reveal-duration': `${duration}ms`,
        '--reveal-delay': `${delay}ms`,
        '--reveal-from': fromTransform,
      }}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Reveal
