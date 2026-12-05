import { useEffect, useRef } from 'react'

// Modal image viewer built on <dialog>: focus trap + Esc come from the browser.
export default function Lightbox({ images, index, onClose, onIndex }) {
  const ref = useRef(null)
  const open = index !== null
  const many = images.length > 1

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (!many) return
      if (e.key === 'ArrowRight') onIndex((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, images.length, many, onIndex])

  const img = open ? images[index] : null

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Image viewer"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {img && (
        <div className="lightbox__inner">
          <div className="lightbox__bar">
            <span className="lightbox__count">{index + 1} / {images.length}</span>
            <button type="button" className="lb-btn" onClick={onClose} aria-label="Close image viewer">✕</button>
          </div>
          <div className="lightbox__stage">
            {many && (
              <button type="button" className="lb-btn lb-btn--side" onClick={() => onIndex((index - 1 + images.length) % images.length)} aria-label="Previous image">‹</button>
            )}
            <img src={img.src} alt={img.alt} width={img.w} height={img.h} />
            {many && (
              <button type="button" className="lb-btn lb-btn--side" onClick={() => onIndex((index + 1) % images.length)} aria-label="Next image">›</button>
            )}
          </div>
          <p className="lightbox__caption">{img.caption}</p>
        </div>
      )}
    </dialog>
  )
}
