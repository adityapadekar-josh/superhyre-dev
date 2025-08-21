"use client";

import { RecoilRoot } from "recoil";

type RecoilProviderProps = {
  children: React.ReactNode;
};

export const RecoilProvider = ({ children }: RecoilProviderProps) => {
  return <RecoilRoot>{children}</RecoilRoot>;
};
