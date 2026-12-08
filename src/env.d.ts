/** URLs of the client JS and CSS (hashed in production), provided by plugins/web-components.ts. */
declare module "#client-assets" {
  export const script: string;
  export const style: string;
}

/** Web component tag → URL of its client chunk (which defines the tag), see plugins/web-components.ts. */
declare module "virtual:web-components" {
  const urls: Record<string, string>;
  export default urls;
}
