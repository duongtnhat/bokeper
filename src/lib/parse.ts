import Parse from "parse";
import { env } from "@/config/env";

Parse.initialize(env.parseAppId, env.parseJavascriptKey);
Parse.serverURL = env.parseServerUrl;

export { Parse };
