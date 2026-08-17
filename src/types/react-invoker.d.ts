import "react";

// Module augmentation for the HTML Invoker Commands API (`command` / `commandFor`
// attributes on <button>), supported in Chrome 135+. These attributes are not yet
// part of @types/react's ButtonHTMLAttributes, so we declare them here to allow
// typed usage in JSX without falling back to `any`.
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLButtonElement/command
declare module "react" {
    interface ButtonHTMLAttributes<T> extends HTMLAttributes<T> {
        command?: string;
        commandfor?: string;
    }
}
