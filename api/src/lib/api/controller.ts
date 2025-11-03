export function Controller(basePathParts: string | string[]): ClassDecorator {
  return (target: Object) => {
    Reflect.defineMetadata(
      'basePathParts',
      Array.isArray(basePathParts) ? basePathParts : [basePathParts],
      target
    );
  };
}
