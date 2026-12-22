export interface SignInRes {
    user: {
        id: string;
        name: string;
        role: "ADMIN" | "USER";
    },
    csrf: string;
    permissions: string[]
}