import { Schema } from "effect";
import { HttpApiEndpoint, HttpApiGroup } from "effect/http-api";
import { NotFound } from "effect/http-api/HttpApiError";
import { CreateUser, IdParams, UpdateUser, User } from "../domain/user.schema";

export class UsersGroup extends HttpApiGroup.make("users")
  .add(
    HttpApiEndpoint.get("list", "/", {
      success: Schema.Array(User),
    }),
  )
  .add(
    HttpApiEndpoint.get("get", "/:id", {
      params: IdParams,
      success: User,
      error: [NotFound],
    }),
  )
  .add(
    HttpApiEndpoint.post("create", "/", {
      payload: CreateUser,
      success: User,
    }),
  )
  .add(
    HttpApiEndpoint.put("update", "/:id", {
      params: IdParams,
      payload: UpdateUser,
      success: User,
      error: [NotFound],
    }),
  )
  .add(
    HttpApiEndpoint.delete("remove", "/:id", {
      params: IdParams,
      error: [NotFound],
    }),
  )
  .prefix("/users") {}
