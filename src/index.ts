import { BunHttpServer, BunRuntime } from "@effect/platform-bun";
import { Layer } from "effect";
import { HttpRouter } from "effect/http";
import { HttpApiBuilder, HttpApiScalar } from "effect/http-api";
import { api } from "./api";
import { InMemoryUserRepository } from "./module/users/in-memory-user.repository";
import { UsersHandler } from "./module/users/users.handler";

const ApiRoutes = HttpApiBuilder.layer(api, {
  openapiPath: "/openapi.json",
}).pipe(Layer.provide(UsersHandler), Layer.provide(InMemoryUserRepository));

const DocsRoute = HttpApiScalar.layer(api, { path: "/docs" });

const AllRoutes = Layer.mergeAll(ApiRoutes, DocsRoute);

const HttpServerLive = HttpRouter.serve(AllRoutes).pipe(
  Layer.provide(BunHttpServer.layer({ port: 3333 })),
);

Layer.launch(HttpServerLive).pipe(BunRuntime.runMain);
