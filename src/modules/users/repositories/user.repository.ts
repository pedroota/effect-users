import { Context, Effect } from "effect";
import type { UserNotFound } from "../domain/user.errors";
import type { User } from "../domain/user.schema";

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
