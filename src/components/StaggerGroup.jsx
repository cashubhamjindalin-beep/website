import { Children, isValidElement } from 'react'
import Reveal from './Reveal'

function StaggerGroup({
  children,
  stagger = 90,
  direction = 'up',
  duration = 650,
  distance = 16,
  threshold = 0.12,
  rootMargin = '0px 0px -6% 0px',
  once = true,
  className = '',
  itemClassName = '',
}) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child

        return (
          <Reveal
            key={child.key ?? index}
            direction={direction}
            delay={index * stagger}
            duration={duration}
            distance={distance}
            threshold={threshold}
            rootMargin={rootMargin}
            once={once}
            className={itemClassName}
          >
            {child}
          </Reveal>
        )
      })}
    </div>
  )
}

export default StaggerGroup
