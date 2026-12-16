'use client'
import { useRowLabel } from '@payloadcms/ui'

/** Array rows show their name instead of «Eintrag 01». */
export const NameRowLabel = () => {
  const { data, rowNumber } = useRowLabel<{
    name?: string
    title?: string
    question?: string
    label?: string
  }>()
  return (
    <span>
      {data?.name ||
        data?.title ||
        data?.question ||
        data?.label ||
        `Eintrag ${String((rowNumber ?? 0) + 1).padStart(2, '0')}`}
    </span>
  )
}
