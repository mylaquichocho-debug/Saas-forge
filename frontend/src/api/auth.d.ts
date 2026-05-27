export interface AuthResponse {
    token: string;
    user: {
        id: string;
        email: string;
        name?: string;
    };
}
export interface ApiError {
    message: string;
    status: number;
}
export declare function login(email: string, password: string): Promise<AuthResponse>;
export declare function register(name: string, email: string, password: string): Promise<AuthResponse>;
export declare function getMe(token: string): Promise<AuthResponse['user']>;
//# sourceMappingURL=auth.d.ts.map