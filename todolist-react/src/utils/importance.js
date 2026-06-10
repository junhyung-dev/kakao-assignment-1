const IMPORTANCE_INFO = {
  'very-important': {
    label: '매우중요',
    className: 'very-important',
  },
  important: {
    label: '중요',
    className: 'important',
  },
  'not-important': {
    label: '별로 안중요',
    className: 'not-important',
  },
}

export function getImportanceInfo(importance = 'not-important') {
  return IMPORTANCE_INFO[importance] || IMPORTANCE_INFO['not-important']
}
