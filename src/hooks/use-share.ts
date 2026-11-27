import React from 'react';
import { Share, type ShareContent } from 'react-native';

import PlatformUtils from '../utils/platform';

const buildContent = (message: string, url: string): ShareContent =>
  PlatformUtils.isIos ? { message, url } : { message: url, title: message };

/**
 * Opens the native share sheet once `setStartShare(true)` is called
 */
const useShare = (message: string, url: string) => {
  const [startShare, setStartShare] = React.useState(false);

  React.useEffect(() => {
    if (!startShare) return;
    Share.share(buildContent(message, url))
      .catch(() => null)
      .finally(() => setStartShare(false));
  }, [message, startShare, url]);

  return { setStartShare };
};

export default useShare;
