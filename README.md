# YummiQ Web - Smart Product Solutions Website

A modern product introduction website built with Next.js and React, showcasing YummiQ's smart product solutions and features.

## Features

- 🎨 Modern responsive design
- 📱 Mobile-friendly interface
- ⚡ Fast performance based on Next.js 13.5.6
- 🎯 SEO optimized
- 🔒 Complete privacy policy and terms of service
- 🌐 Multi-language support (English)
- 🚀 Showcase smart product solutions

## Page Structure

- **Homepage** (`/`) - YummiQ product introduction and core features showcase
- **Privacy Policy** (`/privacy`) - Detailed data collection and usage information
- **Terms of Service** (`/terms`) - Service terms and usage agreement

## Tech Stack

- **Framework**: Next.js 13.5.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)

## Quick Start

### Requirements

- Node.js 18.0 or higher
- npm or yarn package manager

### Install Dependencies

```bash
npm install
# or
yarn install
```

### Development Mode

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
# or
yarn build
```

### Start Production Server

```bash
npm start
# or
yarn start
```

## Project Structure

```
YummiQWeb/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── privacy/           # Privacy policy page
│   └── terms/             # Terms of service page
├── components/            # React components
│   ├── Header.tsx         # Navigation header component
│   └── Footer.tsx         # Footer component
├── public/                # Static assets
├── package.json           # Project configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── next.config.js         # Next.js configuration
└── README.md              # Project documentation
```

## Customization

### Modify Brand Information

Update brand-related information in the following files:

- `app/layout.tsx` - Website title and description
- `components/Header.tsx` - Navigation brand name
- `components/Footer.tsx` - Footer contact information

### Modify Styles

- `tailwind.config.js` - Tailwind CSS theme configuration
- `app/globals.css` - Global style definitions

### Modify Content

- `app/page.tsx` - Homepage product introduction content
- `app/privacy/page.tsx` - Privacy policy content
- `app/terms/page.tsx` - Terms of service content

## Deployment

### Vercel Deployment (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Automatic deployment completed

### Other Platforms

The project can be deployed to any platform that supports Node.js:

- Netlify
- AWS Amplify
- Alibaba Cloud
- Tencent Cloud

## Development Guide

### Adding New Pages

1. Create a new folder in the `app/` directory
2. Add a `page.tsx` file
3. Add navigation links in `components/Header.tsx`

### Adding New Components

1. Create a new `.tsx` file in the `components/` directory
2. Export the React component
3. Import and use where needed

### Style Guidelines

- Use Tailwind CSS class names
- Follow mobile-first responsive design
- Maintain consistent spacing and color schemes

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contact Us

For any questions or suggestions, please contact:

- Email: contact@yummiq.com
- Phone: +86 400-123-4567
- Address: Zhangjiang Hi-Tech Park, Pudong New Area, Shanghai, China 