'use client';

import axios, { AxiosError } from 'axios';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export const api = axios.create({
  baseURL: '/',
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

type Method = 'get' | 'post';

interface RequesterOptions {
  params?: Record<string, unknown>;
  method?: Method;
  body?: unknown;
  /** Set to false for requests that should wait for a manual `run()` call. */
  auto?: boolean;
}

interface RequesterState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useRequester<T>(endpoint: string | null, options: RequesterOptions = {}) {
  const { params, method = 'get', body, auto = true } = options;
  const paramsRef = useRef(params);
  const bodyRef = useRef(body);
  paramsRef.current = params;
  bodyRef.current = body;

  const paramsKey = useMemo(() => JSON.stringify(params ?? {}), [params]);
  const [state, setState] = useState<RequesterState<T>>({
    data: null,
    loading: auto && Boolean(endpoint),
    error: null,
  });
  const [attempt, setAttempt] = useState(0);
  const inFlight = useRef<AbortController | null>(null);

  const run = useCallback(
    async (override?: { params?: Record<string, unknown>; body?: unknown }) => {
      if (!endpoint) return null;

      inFlight.current?.abort();
      const controller = new AbortController();
      inFlight.current = controller;
      setState((previous) => ({ ...previous, loading: true, error: null }));

      try {
        const response = await api.request<T>({
          url: endpoint,
          method,
          params: override?.params ?? paramsRef.current,
          data: override?.body ?? bodyRef.current,
          signal: controller.signal,
        });
        setState({ data: response.data, loading: false, error: null });
        return response.data;
      } catch (error) {
        if (axios.isCancel(error)) return null;

        const message =
          error instanceof AxiosError
            ? (error.response?.data as { message?: string } | undefined)?.message ?? error.message
            : 'Request failed';

        setState({ data: null, loading: false, error: message });
        return null;
      }
    },
    [endpoint, method],
  );

  useEffect(() => {
    if (!auto || !endpoint) return;
    run();
    return () => inFlight.current?.abort();
  }, [auto, endpoint, method, paramsKey, attempt, run]);

  const refetch = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, run, refetch };
}
