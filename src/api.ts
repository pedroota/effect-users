import { HttpApi } from "effect/http-api";
import { UsersGroup } from "./modules/users/http/users.group";

export const api = HttpApi.make("UsersApi").add(UsersGroup);
