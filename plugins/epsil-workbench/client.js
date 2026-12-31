// Importing this asset gives us its URL without downloading the engine.
import engineUrl from "@generated/epsil-workbench/default/engine.bundle";
import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";

if (ExecutionEnvironment.canUseDOM) {
  window.moduleMap["compute-engine"] = engineUrl;
  window.moduleMap["@cortex-js/compute-engine"] = engineUrl;
  window.moduleMap["@cortex-js/compute-engine/epsil"] = engineUrl;
}
