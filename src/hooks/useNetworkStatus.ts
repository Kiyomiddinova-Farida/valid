import { useNetworkState } from '@uidotdev/usehooks';

export const useNetworkStatus = () => {
  const networkState = useNetworkState();

  return {
    isOnline: networkState.online,
    isOffline: !networkState.online,
    effectiveType: networkState.effectiveType,
    downlink: networkState.downlink,
    rtt: networkState.rtt,
  };
};
