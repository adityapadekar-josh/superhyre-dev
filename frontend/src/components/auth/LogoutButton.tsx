"use client";

import { useRouter } from "next/navigation";
import { useSetRecoilState } from "recoil";

import { Button } from "@/components/ui/button";

import { AccessTokenAtom } from "@/atoms/auth.atoms";
import * as AuthServices from "@/services/auth.services";

interface LogoutButtonProps {
  children?: React.ReactNode;
}

export const LogoutButton = ({ children }: LogoutButtonProps) => {
  const router = useRouter();

  // const setUser = useSetRecoilState(UserAtom);
  const setAccessToken = useSetRecoilState(AccessTokenAtom);

  const handleLogout = async () => {
    try {
      await AuthServices.logout();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
    } finally {
      router.push("/auth/login");
      // setUser(null);
      setAccessToken(null);
    }
  };

  return (
    <Button variant="outline" type="button" onClick={handleLogout} size="sm">
      {children}
    </Button>
  );
};
