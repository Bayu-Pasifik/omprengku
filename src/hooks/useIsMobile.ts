import { useMediaQuery } from './useMediaQuery';

/** Touch devices and narrow windows get the lighter rendering profile. */
export function useIsMobile() {
  return useMediaQuery('(max-width: 899px), (pointer: coarse)');
}
