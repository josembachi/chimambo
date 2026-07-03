declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module 'next/navigation' {
  export function useRouter(): {
    push(url: string): void;
    replace(url: string): void;
    back(): void;
  };
  export function usePathname(): string;
}

declare module 'next/image' {
  const Image: any;
  export default Image;
}
