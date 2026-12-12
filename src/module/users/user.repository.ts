import { Context, Effect, Schema } from "effect";
import type { User } from "./users.schema";

export class UserNotFound extends Schema.TaggedError<UserNotFound>()(
  "UserNotFound",
  { id: Schema.String },
) {}

export type UserInput = Omit<User, "id">;

export class UserRepository extends Context.Service<
  UserRepository,
  {
    readonly findAll: () => Effect.Effect<ReadonlyArray<User>>;
    readonly findById: (id: string) => Effect.Effect<User, UserNotFound>;
    readonly create: (input: UserInput) => Effect.Effect<User>;
    readonly update: (
      id: string,
      input: UserInput,
    ) => Effect.Effect<User, UserNotFound>;
    readonly remove: (id: string) => Effect.Effect<void, UserNotFound>;
  }
>()("app/users/UserRepository") {}
