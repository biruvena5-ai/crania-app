# COLOR SCHEME - CRANIORA ACADEMY

## 🎨 Brand Colors

### Primary Color
**Navy Blue** - #001B46
- RGB: rgb(0, 27, 70)
- HSL: hsl(217, 100%, 14%)
- Usage: Headers, primary buttons, navigation, important elements
- Represents: Trust, professionalism, medical authority, stability

### Secondary Color
**Cream** - #EBE6DD
- RGB: rgb(235, 230, 221)
- HSL: hsl(39, 23%, 89%)
- Usage: Backgrounds, cards, subtle accents, secondary elements
- Represents: Warmth, elegance, sophistication, comfort

---

## 🌈 Complete Color Palette

### Accent Colors

**Orange** - #F97316
- RGB: rgb(249, 115, 22)
- Usage: Notifications, alerts, call-to-action
- Represents: Energy, urgency, attention

**Success Green** - #10B981
- RGB: rgb(16, 185, 129)
- Usage: Success messages, completed tasks, positive feedback
- Represents: Success, completion, positive

**Warning Yellow** - #F59E0B
- RGB: rgb(245, 158, 11)
- Usage: Warning messages, pending status
- Represents: Caution, attention needed

**Error Red** - #EF4444
- RGB: rgb(239, 68, 68)
- Usage: Error messages, destructive actions, alerts
- Represents: Error, danger, critical

---

## 🎯 Color Usage Guidelines

### Primary Navy Blue (#001B46)
- ✅ Navigation bar background
- ✅ Primary buttons
- ✅ Headers (H1, H2)
- ✅ Active menu items
- ✅ Important badges
- ✅ Links (hover state)
- ✅ Icons (primary actions)

### Secondary Cream (#EBE6DD)
- ✅ Page backgrounds
- ✅ Card backgrounds
- ✅ Sidebar backgrounds
- ✅ Input field backgrounds
- ✅ Modal backgrounds
- ✅ Subtle borders
- ✅ Disabled button backgrounds

### Text Colors
- **Primary Text**: #111827 (dark gray) on light backgrounds
- **Secondary Text**: #6B7280 (medium gray) for less important text
- **Light Text**: #FFFFFF (white) on dark backgrounds
- **Muted Text**: #9CA3AF (light gray) for placeholders

---

## 📱 UI Component Colors

### Buttons

**Primary Button:**
- Background: #001B46 (Navy Blue)
- Text: #FFFFFF (White)
- Hover: #002A6B (Lighter Navy)
- Active: #001230 (Darker Navy)

**Secondary Button:**
- Background: #EBE6DD (Cream)
- Text: #001B46 (Navy Blue)
- Border: #001B46
- Hover: #DDD8CF (Darker Cream)

**Danger Button:**
- Background: #EF4444 (Red)
- Text: #FFFFFF (White)
- Hover: #DC2626 (Darker Red)

### Cards
- Background: #FFFFFF (White)
- Border: #EBE6DD (Cream)
- Shadow: rgba(0, 27, 70, 0.1)
- Hover: rgba(0, 27, 70, 0.05) background tint

### Forms
- Input Background: #FFFFFF (White)
- Input Border: #EBE6DD (Cream)
- Input Focus Border: #001B46 (Navy Blue)
- Input Placeholder: #9CA3AF (Light Gray)
- Label: #374151 (Dark Gray)

### Navigation
- Background: #001B46 (Navy Blue)
- Active Item: #002A6B (Lighter Navy)
- Text: #FFFFFF (White)
- Hover: rgba(255, 255, 255, 0.1)

### Badges
- **Admin**: #001B46 (Navy Blue)
- **Moderator**: #7C3AED (Purple)
- **Bendahara**: #10B981 (Green)
- **Mahasiswa**: #6B7280 (Gray)

### Status Colors
- **Pending**: #F59E0B (Yellow)
- **Approved**: #10B981 (Green)
- **Rejected**: #EF4444 (Red)
- **Draft**: #6B7280 (Gray)
- **Active**: #10B981 (Green)
- **Inactive**: #9CA3AF (Light Gray)

---

## 🎨 Tailwind CSS Configuration

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#001B46',
          50: '#E6EBF5',
          100: '#CCD7EB',
          200: '#99AFD7',
          300: '#6687C3',
          400: '#335FAF',
          500: '#001B46',
          600: '#001638',
          700: '#00102A',
          800: '#000B1C',
          900: '#00050E',
        },
        secondary: {
          DEFAULT: '#EBE6DD',
          50: '#FFFFFF',
          100: '#F9F7F4',
          200: '#EBE6DD',
          300: '#DDD5C6',
          400: '#CFC4AF',
          500: '#C1B398',
          600: '#B3A281',
          700: '#9A8A6D',
          800: '#7A6D56',
          900: '#5A503F',
        },
        accent: {
          DEFAULT: '#F97316',
          50: '#FEF3E9',
          100: '#FDE7D3',
          200: '#FBCFA7',
          300: '#F9B77B',
          400: '#F79F4F',
          500: '#F97316',
          600: '#E05C05',
          700: '#A84404',
          800: '#702D03',
          900: '#381601',
        },
      },
    },
  },
}
```

---

## 🌓 Dark Mode Colors (Future Enhancement)

### Primary Colors (Dark Mode)
- **Primary**: #3B82F6 (Lighter Blue)
- **Secondary**: #1F2937 (Dark Gray)
- **Background**: #111827 (Very Dark Gray)
- **Surface**: #1F2937 (Dark Gray)
- **Text**: #F9FAFB (Light Gray)

---

## ♿ Accessibility

### Contrast Ratios (WCAG 2.1 AA)

**Navy Blue (#001B46) on White (#FFFFFF):**
- Contrast Ratio: 14.5:1 ✅ (Excellent)
- Passes AAA for normal text
- Passes AAA for large text

**Navy Blue (#001B46) on Cream (#EBE6DD):**
- Contrast Ratio: 12.8:1 ✅ (Excellent)
- Passes AAA for normal text
- Passes AAA for large text

**Dark Gray (#111827) on White (#FFFFFF):**
- Contrast Ratio: 16.1:1 ✅ (Excellent)
- Passes AAA for all text sizes

**White (#FFFFFF) on Navy Blue (#001B46):**
- Contrast Ratio: 14.5:1 ✅ (Excellent)
- Passes AAA for all text sizes

---

## 🎯 Color Psychology

### Navy Blue (#001B46)
- **Emotions**: Trust, stability, professionalism, intelligence
- **Perfect for**: Medical/academic applications, professional tools
- **Cultural**: Universally associated with trust and authority

### Cream (#EBE6DD)
- **Emotions**: Warmth, comfort, elegance, sophistication
- **Perfect for**: Backgrounds, creating calm atmosphere
- **Cultural**: Associated with purity and simplicity

### Orange (#F97316)
- **Emotions**: Energy, enthusiasm, attention
- **Perfect for**: Call-to-action, notifications
- **Cultural**: Stimulates activity and appetite for action

---

## 📐 Design Principles

### Hierarchy
1. **Primary (Navy Blue)**: Most important elements
2. **Accent (Orange)**: Attention-grabbing elements
3. **Secondary (Cream)**: Supporting elements
4. **Neutral (Grays)**: Background and text

### Balance
- 60% Neutral (White, Cream, Gray)
- 30% Primary (Navy Blue)
- 10% Accent (Orange, Green, Red, Yellow)

### Consistency
- Use primary color for all primary actions
- Use secondary color for backgrounds and subtle elements
- Use accent colors sparingly for emphasis
- Maintain consistent color usage across all pages

---

## 🖼️ Example Combinations

### Header/Navigation
- Background: #001B46 (Navy Blue)
- Text: #FFFFFF (White)
- Active: #002A6B (Lighter Navy)

### Content Area
- Background: #F9FAFB (Very Light Gray)
- Cards: #FFFFFF (White)
- Borders: #EBE6DD (Cream)

### Sidebar
- Background: #EBE6DD (Cream)
- Text: #001B46 (Navy Blue)
- Active: #DDD8CF (Darker Cream)

### Forms
- Background: #FFFFFF (White)
- Border: #EBE6DD (Cream)
- Focus: #001B46 (Navy Blue)
- Label: #374151 (Dark Gray)

---

## 📊 Color Testing Tools

- **Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **Color Palette Generator**: https://coolors.co/
- **Accessibility Checker**: https://www.accessibilitychecker.org/
- **Color Blindness Simulator**: https://www.color-blindness.com/coblis-color-blindness-simulator/

---

## 📝 Notes

### Brand Consistency
- Always use exact hex values
- Don't create custom shades without documentation
- Maintain color consistency across all platforms
- Test colors on different devices and screens

### Accessibility First
- Always check contrast ratios
- Test with color blindness simulators
- Provide alternative indicators (not just color)
- Use patterns/icons in addition to colors

### Performance
- Use CSS variables for easy theme switching
- Minimize color variations to reduce CSS size
- Use Tailwind's color utilities for consistency

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Planning Phase
