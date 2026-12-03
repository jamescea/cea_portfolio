import { useReducedMotion, useTransform } from 'motion/react'

/**
 * A scroll-linked value (parallax, rotation, drift) that switches off for people
 * who ask their system for reduced motion: they get the static `rest` value instead.
 * `rest` defaults to the start of the range, i.e. how the element looks at rest.
 */
export function useScrollFx(progress, input, output, rest = output[0]) {
  const reduce = useReducedMotion()
  const value = useTransform(progress, input, output)
  return reduce ? rest : value
}
