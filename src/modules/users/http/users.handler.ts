import { Effect } from "effect";
import { HttpApiBuilder, HttpApiError } from "effect/http-api";
import { api } from "../../../api";
import { UserRepository } from "../repositories/user.repository";

export const UsersHandler = HttpApiBuilder.group(
  api,
  "users",
  Effect.fn(function* (handlers) {
    const repo = yield* UserRepository;

    return handlers.handleAll({
      list: () => repo.findAll(),
      get: ({ params }) =>
        repo
          .findById(params.id)
          .pipe(
            Effect.catchTag("UserNotFound", () =>
              Effect.fail(new HttpApiError.NotFound()),
            ),
          ),
      create: ({ payload }) => repo.create(payload),
      update: ({ params, payload }) =>
        repo
          .update(params.id, payload)
          .pipe(
            Effect.catchTag("UserNotFound", () =>
              Effect.fail(new HttpApiError.NotFound()),
            ),
          ),
      remove: ({ params }) =>
        repo
          .remove(params.id)
          .pipe(
            Effect.catchTag("UserNotFound", () =>
              Effect.fail(new HttpApiError.NotFound()),
            ),
          ),
    });
  }),
);
