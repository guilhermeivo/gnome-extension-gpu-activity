import "@girs/gjs";
import "@girs/gjs/dom";
import "@girs/gnome-shell/ambient";
import "@girs/gnome-shell/extensions/global";

declare module 'resource:///org/gnome/shell/extensions/extension.js' {
    export type { ExtensionMetadata } from './node_modules/@girs/gnome-shell/src/types/extension-metadata.js';
}

declare module 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js' {
    export type { ExtensionMetadata } from './node_modules/@girs/gnome-shell/src/types/extension-metadata.js';
}
