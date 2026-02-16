import type { ReactNode } from "react";

interface LayoutBodyProps {
  children: ReactNode;
}

const LayoutBody = ({ children }: LayoutBodyProps) => {
  return (
    <main className="mx-auto w-full px-4 sm:px-6 lg:px-8">
      {children}
    </main>
  );
};

export default LayoutBody;
