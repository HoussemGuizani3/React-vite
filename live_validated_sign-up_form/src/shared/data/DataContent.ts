
interface Valid {
    id: string;
    label: string;
    test: (pw: string) => boolean;
}

interface DataContentValidate {
    rules: Valid[];
    emailOk: (email: string) => boolean;
}

export const DataContent: DataContentValidate = {
    rules: [
        { id: 'len', label: 'At least 8 characters', test: (pw) => pw.length >= 8 },
        { id: 'upper', label: 'One uppercase letter', test: (pw) => /[A-Z]/.test(pw) },
        { id: 'number', label: 'One number', test: (pw) => /[0-9]/.test(pw) },
        { id: 'symbol', label: 'One symbol (!@#$%^&*)', test: (pw) => /[!@#$%^&*]/.test(pw) },
    ],
    emailOk: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
};