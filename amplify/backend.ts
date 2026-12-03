import { defineBackend } from "@aws-amplify/backend";
import { Stack } from "aws-cdk-lib";
import {
  RestApi,
  LambdaIntegration,
  CognitoUserPoolsAuthorizer,
  AuthorizationType,
  Cors,
} from "aws-cdk-lib/aws-apigateway";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
import { storage } from "./storage/resource";
import { hello } from "./functions/hello/resource";

const backend = defineBackend({ auth, data, storage, hello });

const apiStack = backend.createStack("rest-api-stack");
const api = new RestApi(apiStack, "RestApi", {
  restApiName: "snapboard-rest",
  defaultCorsPreflightOptions: {
    allowOrigins: Cors.ALL_ORIGINS,
    allowMethods: Cors.ALL_METHODS,
    allowHeaders: Cors.DEFAULT_HEADERS,
  },
});

const authorizer = new CognitoUserPoolsAuthorizer(apiStack, "Authorizer", {
  cognitoUserPools: [backend.auth.resources.userPool],
});

api.root
  .addResource("hello")
  .addMethod("GET", new LambdaIntegration(backend.hello.resources.lambda), {
    authorizer,
    authorizationType: AuthorizationType.COGNITO,
  });

backend.addOutput({
  custom: {
    API: { restApi: { endpoint: api.url, region: Stack.of(api).region } },
  },
});
