import { a, defineData, type ClientSchema } from "@aws-amplify/backend";

const schema = a.schema({
  Photo: a
    .model({
      path: a.string().required(),
      caption: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(["read"]),
      allow.group("Admins"),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: "userPool" },
});
