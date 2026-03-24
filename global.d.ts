declare module '*.css' {
  const content: Record<string, string>
  export default content
}

declare module '*.mdx' {
  const MDXComponent: (props: any) => JSX.Element
  export default MDXComponent
}

declare module '*.md' {
  const content: string
  export default content
}