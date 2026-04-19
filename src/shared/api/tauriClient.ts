import { invoke, type InvokeArgs } from "@tauri-apps/api/core";

export function invokeTauriCommand<T>(
  command: string,
  args?: InvokeArgs,
): Promise<T> {
  return invoke<T>(command, args);
}
