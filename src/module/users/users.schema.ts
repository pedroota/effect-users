import { Schema } from "effect";

export const User = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  email: Schema.String,
});
export type User = typeof User.Type;

export const CreateUser = Schema.Struct({
  name: Schema.String,
  email: Schema.String,
});

export const UpdateUser = CreateUser;

export const IdParams = { id: Schema.String };
