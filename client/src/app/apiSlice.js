export default apiSlice;
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { cleareToken } from "../features/auth/authSlice";

// an expired or invalid token logs the user out
function withLogout(baseQuery) {
    return async (args, api, extraOptions) => {
        const result = await baseQuery(args, api, extraOptions);
        if (result.error?.status === 401 && api.getState().auth.token) {
            api.dispatch(cleareToken());
            api.dispatch(apiSlice.util.resetApiState());
        }
        return result;
    };
}

const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: withLogout(fetchBaseQuery({
        baseUrl: "http://localhost:2222/",
        credentials: "include",
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.token;
            if (token) {
                headers.set("authorization", `Bearer ${token}`);
            }
            return headers;
        }
    })),
    endpoints: () => ({})
});

export default apiSlice;
