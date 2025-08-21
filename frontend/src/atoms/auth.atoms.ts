import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

import { User } from "@/types/auth.types";

const { persistAtom } = recoilPersist();

export const AccessTokenAtom = atom<string | null>({
  key: "AccessTokenAtom",
  default: null,
});

export const UserAtom = atom<User | null>({
  key: "UserAtom",
  default: null,
  effects_UNSTABLE: [persistAtom],
});
