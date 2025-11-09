export type PasswordRequirement = {
	id: string;
	label: string;
	test: (value: string) => boolean;
};


const escapeForRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const specialCharRegex = new RegExp(`[${escapeForRegExp("!@#$%^&*_.")}]`);

export const passwordRequirements: PasswordRequirement[] = [
	{
		id: "min-length",
		label: "12 caracteres",
		test: (value) => value.length >= 12,
	},
	{
		id: "number",
		label: "un número",
		test: (value) => /\d/.test(value),
	},
	{
		id: "uppercase",
		label: "una letra mayúscula",
		test: (value) => /[A-Z]/.test(value),
	},
	{
		id: "special-char",
		label: `un carácter especial (! @ # $ % ^ & * _ .)`,
		test: (value) => specialCharRegex.test(value),
	},
];

export const evaluatePassword = (password: string) =>
	passwordRequirements.map(({ id, label, test }) => ({
		id,
		label,
		isValid: test(password),
	}));

export const isPasswordValid = (password: string) => evaluatePassword(password).every((requirement) => requirement.isValid);

