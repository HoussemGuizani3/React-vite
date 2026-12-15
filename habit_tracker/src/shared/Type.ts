export interface Props {
    text?: string | number;
    color?: string;
    size?: string;
    fontfamily?: string;
    fontweight?: string;
    display?: string;
    flexdirection?: string;
    justifycontent?: string;
    weight?: string;
    cursor?: string;
    borderBottom? :string;
    width?: string;
    id? : string;
    type?: 'button' | 'submit' | 'reset' ;
    disabled?: boolean;
    bgcolor?: string;
    height?: string; 
    radius?: string;
    border?: string;

     onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface PropsInput {
    value?: string;
    type: string;
    name?: string;
    placeholder?: string;
    width?: string;
    color?: string;
    radius?: string;
    bgcolor?: string;
    border?: string;
    id?: string;
    disabled?: boolean;
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; 

}