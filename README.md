This project is a React + TypeScript application built with Vite and styled using Tailwind CSS and shadcn-ui components. The application can be edited locally in any preferred IDE, supports fast development workflows, and can be deployed to any hosting platform.

How to Work With This Project Locally

You can clone the repository and develop normally using Node.js and npm.

Requirements

Node.js (recommended to install via nvm)

npm or yarn

Steps to set up locally
# 1. Clone the repository
git clone <YOUR_GIT_URL>

# 2. Navigate into the project directory
cd <YOUR_PROJECT_NAME>

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev


This will launch Vite’s development environment with hot-reload so changes update instantly.

Editing the Code

You can modify the project in several ways depending on your workflow:

1. Local development (VS Code or any IDE)

Open the project folder in your editor.

Update any component, page, or configuration file.

The dev server will reload the changes automatically.

2. Editing directly on GitHub

Navigate to the file you want to modify.

Click the pencil icon (✏️ Edit).

Make your changes and commit them.

3. Using GitHub Codespaces

If you prefer a cloud-based development setup:

Open the repository on GitHub

Click Code → Codespaces

Create a new Codespace

Edit and commit changes directly from the cloud environment

Tech Stack

This project is built using:

Vite – Fast, modern build tool

React – Component-based UI library

TypeScript – Strongly-typed JavaScript

Tailwind CSS – Utility-first styling

shadcn-ui – Component library for React applications

Deployment

This project can be deployed to any modern frontend hosting service such as:

Vercel

Netlify

GitHub Pages

Cloudflare Pages

To deploy, simply build the project and upload the output:

npm run build


The production files will be generated in the dist/ folder.

Custom Domain

If you deploy to a hosting provider that supports custom domains, you can easily attach your own domain by updating the DNS records according to the provider’s documentation