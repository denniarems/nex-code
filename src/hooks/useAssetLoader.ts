import { useState, useEffect } from 'react';
import { delayRender, continueRender } from 'remotion';
import { Loader } from 'three';

/**
 * A generic hook that uses Remotion's delayRender while waiting for a Promise to resolve.
 * This ensures heavy assets don't result in blank frames during export.
 */
export function usePromiseLoader<T>(
  loadFn: () => Promise<T>,
  dependencies: unknown[] = []
): { asset: T | null; loading: boolean; error: Error | null } {
  const [asset, setAsset] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const handle = delayRender();
    let isCancelled = false;

    loadFn()
      .then((loadedAsset) => {
        if (!isCancelled) {
          setAsset(loadedAsset);
          continueRender(handle);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
          continueRender(handle);
        }
      });

    return () => {
      isCancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { asset, loading: asset === null && error === null, error };
}

/**
 * A specialized hook for standard Three.js Loaders.
 */
export function useAssetLoader<T>(
  LoaderClass: new () => Loader<T>,
  url: string
): { asset: T | null; error: Error | null; loading: boolean } {
  const [asset, setAsset] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const handle = delayRender(`load-asset-${url}`);
    
    const loader = new LoaderClass();
    
    loader.load(
      url,
      (loadedData) => {
        setAsset(loadedData);
        continueRender(handle);
      },
      undefined,
      (err: unknown) => {
        setError(err instanceof Error ? err : new Error(String(err)));
        continueRender(handle);
      }
    );
  }, [LoaderClass, url]);

  return { asset, error, loading: asset === null && error === null };
}
