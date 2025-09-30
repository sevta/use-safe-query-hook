"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSafeQuery = useSafeQuery;
exports.useSafeMutation = useSafeMutation;
const react_1 = require("react");
function useSafeQuery(fetcher, dependencies = [], options = {}) {
    const { enabled = true, onSuccess, onError } = options;
    const [state, setState] = (0, react_1.useState)({
        data: null,
        loading: true,
        error: null,
    });
    const fetchData = async () => {
        if (!enabled)
            return;
        try {
            setState((prev) => ({ ...prev, loading: true, error: null }));
            const data = await fetcher();
            setState({ data, loading: false, error: null });
            onSuccess?.(data);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
            setState({ data: null, loading: false, error: errorMessage });
            onError?.(errorMessage);
        }
    };
    (0, react_1.useEffect)(() => {
        fetchData();
    }, dependencies);
    return {
        ...state,
        refetch: fetchData,
    };
}
// Additional utility hook
function useSafeMutation(mutator) {
    const [state, setState] = (0, react_1.useState)({
        loading: false,
        error: null,
        data: null,
    });
    const execute = async (variables) => {
        try {
            setState({ loading: true, error: null, data: null });
            const data = await mutator(variables);
            setState({ loading: false, error: null, data });
            return data;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
            setState({ loading: false, error: errorMessage, data: null });
            return null;
        }
    };
    return {
        execute,
        ...state,
    };
}
//# sourceMappingURL=index.js.map