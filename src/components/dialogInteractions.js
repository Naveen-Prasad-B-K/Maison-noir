export function addOutsideDialogDismissal(dialog, onDismiss) {
  const handlePointerDown = (event) => {
    const bounds = dialog.getBoundingClientRect()
    const isOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom

    if (isOutside) onDismiss()
  }

  document.addEventListener('pointerdown', handlePointerDown)
  return () => document.removeEventListener('pointerdown', handlePointerDown)
}
