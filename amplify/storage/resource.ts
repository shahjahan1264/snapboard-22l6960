import { defineStorage } from "@aws-amplify/backend";

export const storage = defineStorage({
  name: "snapboardPhotos",
  access: (allow) => ({
    "photos/*": [
      allow.authenticated.to(["read", "write"]),
      allow.groups(["Admins"]).to(["read", "write", "delete"]),
    ],
  }),
});
