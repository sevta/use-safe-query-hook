import { useEffect, useState } from "react";

export interface UseSafeQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export interface UseSafeQueryOptions {
  enabled?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

export function useSafeQuery<T>(
  fetcher: () => Promise<T>,
  dependencies: any[] = [],
  options: UseSafeQueryOptions = {}
): UseSafeQueryResult<T> {
  const { enabled = true, onSuccess, onError } = options;

  const [state, setState] = useState<Omit<UseSafeQueryResult<T>, "refetch">>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchData = async () => {
    if (!enabled) return;

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const data = await fetcher();
      setState({ data, loading: false, error: null });
      onSuccess?.(data);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setState({ data: null, loading: false, error: errorMessage });
      onError?.(errorMessage);
    }
  };

  useEffect(() => {
    fetchData();
  }, dependencies);

  return {
    ...state,
    refetch: fetchData,
  };
}

// Additional utility hook
export function useSafeMutation<TData, TVariables>(
  mutator: (variables: TVariables) => Promise<TData>
) {
  const [state, setState] = useState<{
    loading: boolean;
    error: string | null;
    data: TData | null;
  }>({
    loading: false,
    error: null,
    data: null,
  });

  const execute = async (variables: TVariables): Promise<TData | null> => {
    try {
      setState({ loading: true, error: null, data: null });
      const data = await mutator(variables);
      setState({ loading: false, error: null, data });
      return data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setState({ loading: false, error: errorMessage, data: null });
      return null;
    }
  };

  return {
    execute,
    ...state,
  };
}
