# Image Usage Guide for Altura Health

## Available Images

All images are located in `/public/images/` and can be referenced using absolute paths starting with `/images/`.

### Hero Images (1920x1080)
- `/images/hero-healthcare.jpg` - Healthcare workers and medical professionals
- `/images/hero-team.jpg` - Professional team collaboration
- `/images/hero-meeting.jpg` - Strategic meetings and planning

### Service Images (600x400)
- `/images/service-training.jpg` - Training and capacity building
- `/images/service-strategy.jpg` - Strategy and policy formulation
- `/images/service-wellness.jpg` - Wellness and healthcare programs

### About/Contact Images (400x400)
- `/images/nairobi-skyline.jpg` - Nairobi city skyline
- `/images/policy-meeting.jpg` - Policy meetings and discussions

## Usage Examples

### Basic Image Component
```jsx
<img 
  src="/images/hero-healthcare.jpg" 
  alt="Healthcare workers" 
  className="w-full h-96 object-cover" 
/>
```

### Hero Section with Background
```jsx
<div className="relative h-screen">
  <img
    src="/images/nairobi-skyline.jpg"
    alt="Nairobi Skyline"
    className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-black/50" />
  <div className="absolute inset-0 flex items-center justify-center">
    <h1 className="text-white text-4xl">Your Content Here</h1>
  </div>
</div>
```

### Service Card with Image
```jsx
<div className="bg-white rounded-lg overflow-hidden shadow-lg">
  <img
    src="/images/service-training.jpg"
    alt="Training programs"
    className="w-full h-48 object-cover"
  />
  <div className="p-6">
    <h3 className="text-xl font-bold mb-2">Capacity Building</h3>
    <p className="text-gray-600">Comprehensive training programs...</p>
  </div>
</div>
```

### Image Gallery
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {[
    '/images/hero-healthcare.jpg',
    '/images/hero-team.jpg', 
    '/images/hero-meeting.jpg'
  ].map((src, index) => (
    <img
      key={index}
      src={src}
      alt={`Gallery image ${index + 1}`}
      className="w-full h-64 object-cover rounded-lg"
    />
  ))}
</div>
```

## Current Implementation

The images are now integrated in the following components:

1. **Home Page** (`/src/pages/Home/index.jsx`)
   - Uses `/images/nairobi-skyline.jpg` for hero background

2. **Services Page** (`/src/pages/Services/index.jsx`)
   - Uses `/images/service-strategy.jpg` for Strategy & Policy
   - Uses `/images/service-training.jpg` for Health Technology
   - Uses `/images/service-wellness.jpg` for Capacity Building

3. **Contact Page** (`/src/pages/Contact/index.jsx`)
   - Uses `/images/nairobi-skyline.jpg` for background

4. **Hero Gallery Component** (`/src/components/HeroGallery.jsx`)
   - New component showcasing all three hero images
   - Can be imported and used in any page

## Best Practices

1. **Always include alt text** for accessibility
2. **Use appropriate sizing** - hero images for full-width, service images for cards
3. **Add loading="lazy"** for images below the fold
4. **Use object-cover class** to maintain aspect ratios
5. **Add hover effects** for interactive elements

## Adding Images to New Components

1. Import the image or use the direct path
2. Add appropriate alt text describing the image content
3. Apply Tailwind classes for styling
4. Consider adding overlays for text readability

Example:
```jsx
const MyComponent = () => {
  return (
    <div className="relative">
      <img
        src="/images/hero-team.jpg"
        alt="Healthcare team collaborating"
        className="w-full h-80 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-4 left-4 text-white">
        <h2 className="text-2xl font-bold">Our Team</h2>
      </div>
    </div>
  );
};
```
