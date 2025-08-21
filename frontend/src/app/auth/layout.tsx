import { Suspense } from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense>
      <div className="h-full flex items-center justify-center bg-[#F7F9FB] ">
        {children}
      </div>
    </Suspense>
  );
};

export default AuthLayout;
