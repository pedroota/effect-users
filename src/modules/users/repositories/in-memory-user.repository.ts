import { Effect, Layer, Ref } from "effect";
import { UserNotFound } from "../domain/user.errors";
import type { User } from "../domain/user.schema";
import { type UserInput, UserRepository } from "./user.repository";

export const InMemoryUserRepository = Layer.effect(
  UserRepository,
  Effect.gen(function* () {
    const store = yield* Ref.make(new Map<string, User>());

    const findAll = Effect.fn("UserRepository.findAll")(function* () {
      const users = yield* Ref.get(store);
      return Array.from(users.values());
    });

    const findById = Effect.fn("UserRepository.findById")(function* (
      id: string,
    ) {
      const users = yield* Ref.get(store);
      const user = users.get(id);
      if (!user) return yield* new UserNotFound({ id });
      return user;
    });

    const create = Effect.fn("UserRepository.create")(function* (
      input: UserInput,
    ) {
      const user: User = { id: crypto.randomUUID(), ...input };
      yield* Ref.update(store, (users) => new Map(users).set(user.id, user));
      return user;
    });

    const update = Effect.fn("UserRepository.update")(function* (
      id: string,
      input: UserInput,
    ) {
      const user: User = { id, ...input };
      const found = yield* Ref.modify(store, (users) =>
        users.has(id) ? [true, new Map(users).set(id, user)] : [false, users],
      );
      if (!found) return yield* new UserNotFound({ id });
      return user;
    });

    const remove = Effect.fn("UserRepository.remove")(function* (id: string) {
      const found = yield* Ref.modify(store, (users) => {
        if (!users.has(id)) {
          return [false, users];
        }
        const next = new Map(users);
        next.delete(id);
        return [true, next];
      });
      if (!found) return yield* new UserNotFound({ id });
    });

    return UserRepository.of({ findAll, findById, create, update, remove });
  }),
);
