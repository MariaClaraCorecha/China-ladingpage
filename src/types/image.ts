export interface ImageCredit {
  title: string
  author: string
  license: string
  licenseUrl?: string
  sourceUrl: string
}

/** Arquivo de imagem com seus créditos, independente de onde será exibido. */
export interface ImageAsset {
  src: string
  credit: ImageCredit
}

/** Imagem pronta para exibição: o asset mais o texto alternativo no contexto de uso. */
export interface Photo extends ImageAsset {
  alt: string
}
