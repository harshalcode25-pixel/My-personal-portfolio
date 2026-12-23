import { useEffect, useState } from 'react'
import { observeReveals, sectionIds, trackActiveSection } from '../utils/behavior'

export function useSectionReveals(route) {
  useEffect(() => observeReveals(), [route])
}

export function useActiveSection(enabled) {
  const [active, setActive] = useState('identity')
  useEffect(() => {
    if (enabled) return trackActiveSection(sectionIds, setActive)
  }, [enabled])
  return active
}
