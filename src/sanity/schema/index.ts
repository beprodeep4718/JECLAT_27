import * as documents from "./documents";
import * as objects from "./objects";

// objects.ts also exports two field helpers, which are functions rather than types
export const schemaTypes = [...Object.values(documents), ...Object.values(objects).filter((o) => typeof o !== "function")];
