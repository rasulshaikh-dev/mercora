import { useEffect } from 'react'

interface PageMeta {
  title: string
  description: string
}

function updateMetaTag(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(
    `meta[name="${name}"]`,
  )

  if (!meta) {
    meta = document.createElement('meta')
    meta.name = name
    document.head.appendChild(meta)
  }

  meta.content = content
}

function updatePropertyTag(property: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  )

  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('property', property)
    document.head.appendChild(meta)
  }

  meta.content = content
}

export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    document.title = title

    updateMetaTag('description', description)

    updatePropertyTag('og:title', title)
    updatePropertyTag('og:description', description)

    updateMetaTag('twitter:title', title)
    updateMetaTag('twitter:description', description)
  }, [title, description])
}
