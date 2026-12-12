import { HttpApi } from "effect/http-api";
import { UsersGroup } from "./module/users/users.group";

export const api = HttpApi.make("UsersApi").add(UsersGroup);
