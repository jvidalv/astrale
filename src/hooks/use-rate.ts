import * as StoreReview from 'expo-store-review';
import React from 'react';

/**
 * Asks for an in-app store review once `setRate(true)` is called
 */
const useRate = () => {
  const [rate, setRate] = React.useState(false);
  const [rated, setRated] = React.useState(false);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    if (!rate) return;
    (async () => {
      if (await StoreReview.isAvailableAsync()) {
        await StoreReview.requestReview();
        setRated(true);
      }
    })().catch(() => setError(true));
  }, [rate]);

  return { setRate, rated, error };
};

export default useRate;
