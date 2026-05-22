# QuizForge UI Design System

## 🎨 Design Overview

A modern dark-themed quiz platform with:
- **Dark Navy Background** (#0f172a) with subtle purple radial gradient
- **Purple Accent Color** (#a78bfa) for interactive elements
- **Syne Font** - Bold, distinctive headings
- **DM Sans Font** - Clean, readable body text
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Polished transitions and interactions

---

## 📦 CSS Variables

All design tokens are defined in `src/styles/variables.css`

### Colors
```css
--bg-dark: #0f172a              /* Main background */
--bg-darker: #0a0f1a            /* Darker background */
--bg-card: #1a2435              /* Card background */
--bg-input: #ffffff             /* Input background */

--purple-primary: #a78bfa       /* Primary accent */
--purple-dark: #7c3aed          /* Darker purple */
--purple-light: #ddd6fe         /* Lighter purple */

--text-white: #ffffff           /* White text */
--text-light: #e0e7ff           /* Light gray text */
--text-muted: #9ca3af           /* Muted text */
--text-secondary: #6b7280       /* Secondary text */
--text-placeholder: #9ca3af     /* Placeholder text */

--success: #10b981              /* Success color */
--error: #ef4444                /* Error color */
--warning: #f59e0b              /* Warning color */
--info: #3b82f6                 /* Info color */
```

### Spacing Scale
```css
--spacing-xs: 0.25rem
--spacing-sm: 0.5rem
--spacing-md: 1rem
--spacing-lg: 1.5rem
--spacing-xl: 2rem
--spacing-2xl: 3rem
--spacing-3xl: 4rem
```

### Typography
```css
--font-syne: 'Syne', sans-serif          /* Headings */
--font-dm-sans: 'DM Sans', sans-serif    /* Body text */

--text-xs: 0.75rem
--text-sm: 0.875rem
--text-base: 1rem
--text-lg: 1.125rem
--text-xl: 1.25rem
--text-2xl: 1.5rem
--text-3xl: 1.875rem
--text-4xl: 2.25rem
```

---

## 🔘 Button Component

### Import
```jsx
import { Button } from './components/UI';
```

### Variants
```jsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="success">Success</Button>
<Button variant="error">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="text">Text</Button>
```

### Sizes
```jsx
<Button size="sm">Small</Button>
<Button size="md">Medium (default)</Button>
<Button size="lg">Large</Button>
```

### States
```jsx
<Button block>Full Width</Button>
<Button disabled>Disabled</Button>
<Button loading>Loading...</Button>
<Button onClick={() => {}}>With Handler</Button>
```

### CSS Classes
```css
.btn                 /* Base button */
.btn-primary         /* Primary gradient */
.btn-secondary       /* Secondary style */
.btn-success         /* Success style */
.btn-error           /* Error style */
.btn-warning         /* Warning style */
.btn-outline         /* Outline style */
.btn-text            /* Text only */
.btn-sm              /* Small size */
.btn-lg              /* Large size */
.btn-block           /* Full width */
```

---

## 📝 Form Components

### Input
```jsx
import { Input } from './components/FormElements';

<Input 
  label="Email"
  type="email"
  name="email"
  placeholder="you@example.com"
  value={formData.email}
  onChange={handleChange}
  error={errors.email}
  help="We'll never share your email"
  required
/>
```

### Select
```jsx
import { Select } from './components/FormElements';

<Select 
  label="Quiz Difficulty"
  name="difficulty"
  options={[
    { label: 'Easy', value: 'easy' },
    { label: 'Medium', value: 'medium' },
    { label: 'Hard', value: 'hard' },
  ]}
  required
/>
```

### Textarea
```jsx
import { Textarea } from './components/FormElements';

<Textarea 
  label="Description"
  name="description"
  placeholder="Enter quiz description"
  rows="4"
/>
```

### Checkbox & Radio
```jsx
import { Checkbox, Radio } from './components/FormElements';

<Checkbox 
  label="I agree to terms"
  name="agree"
  onChange={handleChange}
/>

<Radio 
  label="Option 1"
  name="option"
  value="option1"
/>
```

### OTP Input
```jsx
import { OTPInput } from './components/FormElements';

<OTPInput 
  length={6}
  value={otp}
  onChange={(value) => setOtp(value)}
  onComplete={(value) => handleOtpSubmit(value)}
/>
```

### Form Container
```jsx
import { Form, FormRow, Input } from './components/FormElements';

<Form onSubmit={handleSubmit}>
  <FormRow>
    <Input label="First Name" name="firstName" />
    <Input label="Last Name" name="lastName" />
  </FormRow>
  <Input label="Email" name="email" type="email" />
</Form>
```

---

## 🎴 Card Components

### Basic Card
```jsx
import { Card, CardHeader, CardBody, CardFooter } from './components/UI';

<Card>
  <CardHeader>
    <h3>Card Title</h3>
  </CardHeader>
  <CardBody>
    <p>Card content goes here</p>
  </CardBody>
  <CardFooter>
    <Button variant="primary">Action</Button>
  </CardFooter>
</Card>
```

### Alert
```jsx
import { Alert } from './components/UI';

<Alert type="success" title="Success">
  Your changes have been saved successfully!
</Alert>

<Alert type="error" title="Error">
  Something went wrong. Please try again.
</Alert>

<Alert type="warning" title="Warning">
  Please review your changes before proceeding.
</Alert>

<Alert type="info" title="Info">
  Additional information for your reference.
</Alert>
```

### Badge
```jsx
import { Badge } from './components/UI';

<Badge variant="primary">New</Badge>
<Badge variant="success">Completed</Badge>
<Badge variant="error">Failed</Badge>
<Badge variant="warning">Pending</Badge>
```

---

## 📐 Layout Components

### Header with Logo
```jsx
import { Header, Logo, Tagline } from './components/Layout';

<Header>
  <Logo />
  <Tagline>Test your knowledge, earn certificates</Tagline>
</Header>
```

### Container
```jsx
import { Container, ContainerSm } from './components/Layout';

<Container>Content</Container>
<ContainerSm>Centered narrow content</ContainerSm>
```

### Flex Layout
```jsx
import { Flex } from './components/Layout';

<Flex justify="between" align="center" gap={3}>
  <h1>Title</h1>
  <Button>Action</Button>
</Flex>

<Flex direction="column" gap={2}>
  <div>Stacked item 1</div>
  <div>Stacked item 2</div>
</Flex>
```

### Grid Layout
```jsx
import { Grid } from './components/Layout';

<Grid columns={3} gap={4}>
  {items.map(item => <Card key={item.id}>{item.name}</Card>)}
</Grid>
```

### Navbar
```jsx
import { Navbar, NavMenu, NavItem } from './components/Layout';

<Navbar brand={<Logo />}>
  <NavMenu>
    <NavItem href="/dashboard" active>Dashboard</NavItem>
    <NavItem href="/quizzes">Quizzes</NavItem>
    <NavItem href="/results">Results</NavItem>
  </NavMenu>
</Navbar>
```

### Dashboard Layout
```jsx
import { Dashboard, SidebarMenu, SidebarMenuItem } from './components/Layout';

<Dashboard 
  sidebar={
    <SidebarMenu>
      <SidebarMenuItem href="/dashboard" active>Dashboard</SidebarMenuItem>
      <SidebarMenuItem href="/quizzes">Quizzes</SidebarMenuItem>
      <SidebarMenuItem href="/results">Results</SidebarMenuItem>
    </SidebarMenu>
  }
>
  <div>Main content here</div>
</Dashboard>
```

### Page Header & Section
```jsx
import { PageHeader, Section, Divider } from './components/Layout';

<PageHeader 
  title="Dashboard"
  subtitle="Your quiz performance overview"
/>

<Section title="Your Stats">
  {/* Content */}
</Section>

<Divider />

<Section title="Recent Attempts">
  {/* Content */}
</Section>
```

---

## 💡 Usage Examples

### Login Page
```jsx
import { useState } from 'react';
import { Input, Form } from '../components/FormElements';
import { Button, Card } from '../components/UI';
import { Header, Logo, Tagline, ContainerSm } from '../components/Layout';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });

  return (
    <div className="page">
      <ContainerSm>
        <Header>
          <Logo />
          <Tagline>Test your knowledge, earn certificates</Tagline>
        </Header>

        <Card>
          <div className="card-header">
            <h2>Welcome back</h2>
          </div>

          <Form onSubmit={(e) => { e.preventDefault(); }}>
            <Input 
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <Input 
              label="Password"
              type="password"
              placeholder="••••••••"
              required
            />
            <Button type="submit" variant="primary" block>
              Sign In →
            </Button>
          </Form>

          <div className="text-center mt-4">
            <p className="text-muted">
              Don't have an account? <a href="/register">Register</a>
            </p>
          </div>
        </Card>
      </ContainerSm>
    </div>
  );
}
```

### Dashboard Page
```jsx
import { Card } from '../components/UI';
import { Dashboard, SidebarMenu, SidebarMenuItem, PageHeader, Section, StatsGrid } from '../components/Layout';

function StatCard({ label, value, icon }) {
  return (
    <Card>
      <div className="text-center">
        {icon && <div className="text-3xl mb-2">{icon}</div>}
        <p className="text-muted text-sm mb-2">{label}</p>
        <h3 className="text-2xl">{value}</h3>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <Dashboard 
      sidebar={
        <SidebarMenu>
          <SidebarMenuItem href="#" active>📊 Dashboard</SidebarMenuItem>
          <SidebarMenuItem href="#">📝 Quizzes</SidebarMenuItem>
          <SidebarMenuItem href="#">🏆 Results</SidebarMenuItem>
        </SidebarMenu>
      }
    >
      <PageHeader 
        title="Dashboard"
        subtitle="Your quiz performance overview"
      />
      
      <Section title="Your Stats">
        <StatsGrid>
          <StatCard label="Quizzes Taken" value="12" icon="📊" />
          <StatCard label="Avg. Score" value="78%" icon="⭐" />
          <StatCard label="Certificates" value="5" icon="🎓" />
          <StatCard label="Streak" value="7 days" icon="🔥" />
        </StatsGrid>
      </Section>
    </Dashboard>
  );
}
```

---

## 🎯 CSS Classes

### Text Utilities
```html
<p class="text-muted">Muted text</p>
<p class="text-secondary">Secondary text</p>
<p class="text-purple">Purple text</p>
<p class="text-success">Success text</p>
<p class="text-error">Error text</p>
<p class="text-sm">Small text</p>
<p class="text-lg">Large text</p>
<p class="font-bold">Bold text</p>
```

### Spacing Utilities
```html
<div class="mt-1">Margin top small</div>
<div class="mb-2">Margin bottom medium</div>
<div class="p-3">Padding large</div>
<div class="gap-2">Gap medium (for flex)</div>
```

### Flexbox Utilities
```html
<div class="flex gap-2">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<div class="flex flex-column gap-3">
  <div>Stacked</div>
  <div>Items</div>
</div>

<div class="flex justify-center align-center">
  Centered content
</div>
```

---

## 📱 Responsive Design

All components are mobile-responsive:
- **Mobile-first** approach
- **Breakpoints**: 480px, 768px, 1024px, 1280px
- Forms, grids, and layouts automatically adapt

---

## 🌙 Dark Mode

The design system is already optimized for dark mode with:
- High contrast text on dark backgrounds
- Purple accent for visibility
- Smooth transitions between states

---

## 📂 File Structure

```
src/
├── styles/
│   ├── index.css          ← Main entry (imports all CSS)
│   ├── variables.css      ← Design tokens
│   ├── globals.css        ← Base styles
│   ├── buttons.css        ← Button styles
│   ├── cards.css          ← Card & alert styles
│   ├── forms.css          ← Form element styles
│   └── layout.css         ← Layout & navbar styles
├── components/
│   ├── UI.jsx             ← Button, Card, Alert, Badge
│   ├── FormElements.jsx   ← Form inputs, OTP
│   ├── Layout.jsx         ← Layout components
│   └── ProtectedRoute.jsx
└── main.jsx               ← Imports CSS
```

---

## 🚀 Getting Started

1. **Import CSS in main.jsx** ✅ (Already done)
2. **Use components** from `components/` folder
3. **Customize colors** by editing `variables.css`
4. **Create your pages** using the provided examples

---

## 💬 Component Props

All components accept:
- Standard HTML attributes
- `className` for additional CSS classes
- Event handlers (`onClick`, `onChange`, etc.)
- Conditional rendering props
- Style props spread via `...props`

---

Happy building! 🎉
