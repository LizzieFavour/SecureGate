// Material Design 3 Typography System
// Font: Inter (preferred) / system-ui (fallback)

export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
  },
  fontSize: {
    // Display
    'display-large': ['57px', { lineHeight: '64px', letterSpacing: '-0.25px' }],
    'display-medium': ['45px', { lineHeight: '52px', letterSpacing: '0px' }],
    'display-small': ['36px', { lineHeight: '44px', letterSpacing: '0px' }],
    
    // Headline
    'headline-large': ['32px', { lineHeight: '40px', letterSpacing: '0px' }],
    'headline-medium': ['28px', { lineHeight: '36px', letterSpacing: '0px' }],
    'headline-small': ['24px', { lineHeight: '32px', letterSpacing: '0px' }],
    
    // Title
    'title-large': ['22px', { lineHeight: '28px', letterSpacing: '0px' }],
    'title-medium': ['16px', { lineHeight: '24px', letterSpacing: '0.15px' }],
    'title-small': ['14px', { lineHeight: '20px', letterSpacing: '0.1px' }],
    
    // Body (base = body, lg = section headings, xl = page headings per rules)
    'body-large': ['16px', { lineHeight: '24px', letterSpacing: '0.5px' }],
    'body-medium': ['14px', { lineHeight: '20px', letterSpacing: '0.25px' }],
    'body-small': ['12px', { lineHeight: '16px', letterSpacing: '0.4px' }],
    
    // Label (helper text, labels)
    'label-large': ['14px', { lineHeight: '20px', letterSpacing: '0.1px' }],
    'label-medium': ['12px', { lineHeight: '16px', letterSpacing: '0.5px' }],
    'label-small': ['11px', { lineHeight: '16px', letterSpacing: '0.5px' }],
  },
} as const;
