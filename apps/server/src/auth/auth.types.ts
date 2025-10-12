export type JwtPayload = {
	sub: string;
	email?: string;
	user_metadata?: {
		name?: string;
	};
	[key: string]: unknown;
};
