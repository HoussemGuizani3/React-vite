export interface Props {
    text: string;
    color?: string;
    width?: string;
    height?: string;
    size?: string,
    fontfamily?: string;
    fontweight?: string;
    id?: string;
    type?: 'button' | 'submit';
    disabled?: boolean;
    bgcolor?: string;
    radius?: string;
    border?: string;
    onChange?: (e: React.ChangeEvent<HTMLSpanElement>) => void;

    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface PropsInput {
    color?: string;
    fontweight?: string;
    value?: string;
    name?: string;
    type: string;
    placeholder?: string;
    width?: string;
    height?: string;
    border?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

