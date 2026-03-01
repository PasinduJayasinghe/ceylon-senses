import { ReactNode } from "react";

interface LayoutProps {
    children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden">
            {children}
        </div>
    );
};
