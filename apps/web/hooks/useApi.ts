"use client"
import { toast } from "sonner";
// import { useAuths } from "../lib/auth";
// import { useAppSelector } from "@/lib/redux/hooks";
type ApiResponse<T = any> = {
    success: boolean;
    data?: any | T;
    message?: string;
    status: number;
};

type ApiOptions = {
    query?: boolean;
    lang?: boolean;
    msgs?: boolean
    onlyResponse?: boolean;
    options?: RequestInit;
}

export default function useApi() {
    const authToken: any = null // useAppSelector((state) => state.auth.access_token); // الحصول على التوكن من الـ Redux store

    return {
        get: <T>(endpoint: string, options?: ApiOptions) => Api.get<T>(endpoint, authToken, options),
        post: <T>(endpoint: string, data: any, options?: ApiOptions) => Api.post<T>(endpoint, data, authToken, options),
        put: <T>(endpoint: string, data: any, options?: ApiOptions) => Api.put<T>(endpoint, data, authToken, options),
        delete: <T>(endpoint: string, options?: ApiOptions) => Api.delete<T>(endpoint, authToken, options),
    };
}

export class Api {
    private static baseUrl: string = process.env.NEXT_PUBLIC_BASE_API!;

    private static getHeaders(authToken: any, ): any {
        return {
            Accept: "application/json",
            "Content-Type": "application/json",
            "Accept-Language": "ar",
            // ...(lang ? { "Accept-Language": lang } : {}),
            ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        };
    }

    private static async handleResponse(response: Response, onlyResponse?: boolean): Promise<ApiResponse> {
        if (!response.ok) {
            const data = await response.json();
            toast.error(data.message);
            // if (response.status === 401) useAuths().logout();
            return data;
        }

        const data = await response.json();
        return data;
    }

    private static async request<T>(endpoint: string, options: RequestInit, apiOptions?: ApiOptions): Promise<ApiResponse<T>> {
        try {
            const res = await fetch(`${this.baseUrl}${endpoint} `, {
                ...options,
                ...apiOptions?.options
            });
            return await this.handleResponse(res, apiOptions?.onlyResponse);
        } catch (error) {
            console.error({ error });
            return {
                success: true,
                message: "No internet connection",
                status: 500,
            };
        }
    }

    public static async get<T>(endpoint: string, authToken?: string, apiOptions?: ApiOptions): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "GET",
            headers: this.getHeaders(authToken),
        }, apiOptions);
    }

    public static async post<T>(endpoint: string, data: any, authToken?: string, apiOptions?: ApiOptions): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "POST",
            body: JSON.stringify(data),
            headers: this.getHeaders(authToken),
        }, apiOptions);
    }

    public static async put<T>(endpoint: string, data: any, authToken?: string, apiOptions?: ApiOptions): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "PUT",
            body: JSON.stringify(data),
            headers: this.getHeaders(authToken),
        }, apiOptions);
    }

    public static async delete<T>(endpoint: string, authToken?: string, apiOptions?: ApiOptions): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: "DELETE",
            headers: this.getHeaders(authToken),
        }, apiOptions);
    }
}
