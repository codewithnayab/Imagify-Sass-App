#  Imagify — AI-Powered Text-to-Image SaaS

Live : https://imagifyai-alpha.vercel.app

Imagify is a modern AI-powered Text-to-Image SaaS application built using the **MERN stack** and powered by the **Clipdrop API**. It allows users to transform simple text prompts into stunning AI-generated images with just one click.

Designed for designers, marketers, developers, and creative enthusiasts, Imagify makes AI-powered image generation simple, accessible, and intuitive.

<img width="2688" height="1512" alt="upsampled_img_10874652342039224204" src="https://github.com/user-attachments/assets/ef88d216-6606-4bdc-945a-018cedf6bb58" />



##  Features

- 🎨 **AI Image Generation** – Generate high-quality images from text prompts.
- 🤖 **Clipdrop API Integration** – Generate creative visuals using AI.
- 🔐 **User Authentication** – Secure signup and login using JWT.
- 🖼️ **Image History** – Access previously generated images.
- ☁️ **Cloud Storage** – Store and manage generated images.
- 📊 **Admin Dashboard** – Monitor user activity and image generation usage.
- 💳 **SaaS-Ready Architecture** – Designed to support future subscription and payment integration.
- 📥 **Download Images** – Save generated images locally.

##  Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| AI Integration | Clipdrop API |
| Image Storage | Cloudinary |
| Notifications | React Toastify |
| Deployment | Vercel, Netlify, Render, Railway |

## ⚙️ How It Works

1. **Sign Up / Login:** Users create an account or securely log in.
2. **Enter a Prompt:** Describe the image they want to generate, for example: `A cyberpunk cat in Tokyo`.
3. **AI Processing:** Imagify sends the prompt to the Clipdrop API.
4. **Image Generation:** The API processes the prompt and returns the generated image.
5. **Save & Access:** Generated images are displayed and stored for future access.
6. **Download:** Users can download their AI-generated creations.

##  Application Architecture

```text
             ┌──────────────────────┐
             │       User           │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │   React Frontend     │
             │  Tailwind CSS        │
             └──────────┬───────────┘
                        │ REST API
                        ▼
             ┌──────────────────────┐
             │   Node.js + Express  │
             │   JWT Authentication│
             └──────────┬───────────┘
                        │
             ┌──────────┴───────────┐
             ▼                      ▼
    ┌─────────────────┐   ┌─────────────────┐
    │   MongoDB       │   │  Clipdrop API   │
    │ User & History  │   │ AI Image Gen.   │
    └─────────────────┘   └────────┬────────┘
                                   │
                                   ▼
                         ┌─────────────────┐
                         │   Cloudinary    │
                         │ Image Storage   │
                         └─────────────────┘
```

##  Core Functionalities

- **Frontend:** Responsive user interface, prompt input, image previews, navigation, and notifications.
- **Backend:** RESTful APIs, authentication, request handling, and image generation workflows.
- **Database:** Stores user information and image generation history.
- **AI Integration:** Connects user prompts with the Clipdrop image generation service.
- **Admin:** Provides usage monitoring and administrative visibility.

##  Future Enhancements

- 💳 Stripe integration for subscription plans and payments.
- 🎨 Additional AI image generation models.
- 📈 Advanced analytics and usage tracking.
- 🖼️ More image editing and enhancement capabilities.

## 🎯 Project Goal

Imagify aims to make AI-powered creativity accessible through a simple SaaS platform, connecting natural language prompts with powerful image generation technology.

**Turn your imagination into images with Imagify!**
