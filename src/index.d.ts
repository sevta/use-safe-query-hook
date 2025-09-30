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
export declare function useSafeQuery<T>(fetcher: () => Promise<T>, dependencies?: any[], options?: UseSafeQueryOptions): UseSafeQueryResult<T>;
export declare function useSafeMutation<TData, TVariables>(mutator: (variables: TVariables) => Promise<TData>): {
    loading: boolean;
    error: string | null;
    data: TData | null;
    execute: (variables: TVariables) => Promise<TData | null>;
};
//# sourceMappingURL=index.d.ts.map