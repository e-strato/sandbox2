/** Подмена «Превью серии» (сборка лабы): v7 — блока нет и поля блока 12 · v0 — как в продукте */
import { SeriesPreview as Product, type SeriesPreviewProps } from '@/engine/match/SeriesPreview/v1/SeriesPreview'
export const SeriesPreview = (p: SeriesPreviewProps) => (document.body.dataset.v === 'v0' ? <Product {...p} /> : null)
