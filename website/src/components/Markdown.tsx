import { createThemeCss } from '@tanstack/highlight/theme'
import { githubDarkTheme } from '@tanstack/highlight/themes/github-dark'
import { githubLightTheme } from '@tanstack/highlight/themes/github-light'
import {
  Markdown as ReactMarkdown,
  type MarkdownComponents,
} from '@tanstack/markdown/react'
import type { ComponentProps } from 'react'
import { highlightMarkdownCode } from '#/lib/highlight'

const themeCss = createThemeCss({
  light: githubLightTheme,
  dark: githubDarkTheme,
  lightSelector: '.markdown-renderer',
  darkSelector: '.dark .markdown-renderer',
  codeBlockSelector: '.markdown-renderer pre.tm-code',
  lineNumbersSelector: '.markdown-renderer .tm-code--line-numbers',
})

function MarkdownLink({ href, children, ...props }: ComponentProps<'a'>) {
  const external = href?.startsWith('http') ?? false

  return (
    <a
      {...props}
      href={href}
      rel={external ? 'noopener noreferrer' : props.rel}
      target={external ? '_blank' : props.target}
    >
      {children}
    </a>
  )
}

const components = {
  a: MarkdownLink,
} satisfies MarkdownComponents

export function Markdown({ content }: { content: string }) {
  return (
    <div className="markdown-renderer">
      <style>{themeCss}</style>
      <ReactMarkdown
        headingAnchors
        highlighter={highlightMarkdownCode}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
