import { atom } from "recoil";

import { Organization } from "@/types/organization.types";

export const OrganizationAtom = atom<Organization | null>({
  key: "OrganizationAtom",
  default: null,
});
