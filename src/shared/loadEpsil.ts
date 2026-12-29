declare global {
  interface Window {
    moduleMap: Record<string, string>;
  }
}

// Leave native modules outside webpack. Pagefind is also built separately.
export const importAtRuntime = new Function("url", "return import(url)") as (
  url: string,
) => Promise<any>;

export function loadEpsil(): Promise<
  typeof import("@cortex-js/compute-engine/epsil")
> {
  const modules = window.moduleMap;
  // The shared MDX component is also available on mathlive.io.
  const url =
    modules["@cortex-js/compute-engine/epsil"] ??
    modules["compute-engine"] + "/epsil";
  return importAtRuntime(url);
}
