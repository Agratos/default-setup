type AnyObject = Record<string, unknown>;

function toKebabCase(str: string) {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

export function flattenToCSSVariables(obj: AnyObject): Record<string, string> {
  const result: Record<string, string> = {};

  function recurse(current: AnyObject, path: string[]) {
    for (const key in current) {
      const value = current[key];
      const kebabKey = toKebabCase(key);
      const newPath = [...path, kebabKey];

      if (typeof value === "object" && value !== null) {
        recurse(value as AnyObject, newPath);
      } else {
        const varName = `--other-${newPath.join("-")}`;
        result[varName] = String(value);
      }
    }
  }

  recurse(obj, []);
  return result;
}
