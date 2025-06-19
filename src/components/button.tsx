import { themeColour } from "@/utils/data";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  children: React.ReactNode;
};

export default function Button({className, children, ...props}: ButtonProps){
    return <button className={`p-2 bg-linear-65 from-[#009689] to-[#05DF72] rounded-xl text-white cursor-pointer ${className}`} {...props}>
        {children}
    </button>
}