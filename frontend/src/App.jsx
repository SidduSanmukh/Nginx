import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  useEffect(() => {
  axios.get("/api/health")
    .then(res => console.log(res.data))
    .catch(err => console.error(err));
}, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-2">
          React + Docker + Nginx Deployment Guide
        </h1>
        <p className="text-slate-600 mb-10">
          Documentation for running and deploying this React application using
          Docker and Nginx.
        </p>

        {/* Overview */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">
            Overview
          </h2>

          <p className="leading-7">
            This project is a React frontend application packaged using Docker
            and served through Nginx in production. Docker provides a consistent
            runtime environment, while Nginx efficiently serves the static build
            files.
          </p>
        </section>

        {/* Architecture */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">
            Architecture
          </h2>

          <div className="bg-white border rounded-lg p-4 font-mono text-sm">
            Browser
            <br />
            ↓
            <br />
            Nginx Container
            <br />
            ↓
            <br />
            React Production Build
          </div>
        </section>

        {/* Docker */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">
            Docker Configuration
          </h2>

          <p className="mb-4">
            Docker is used to build and package the React application into a
            container image.
          </p>

          <h3 className="text-lg font-medium mb-2">Dockerfile</h3>

          <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
            {`# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Production Stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]`}
          </pre>
        </section>

        {/* Nginx */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">
            Nginx Configuration
          </h2>

          <p className="mb-4">
            Nginx serves the generated React build and supports client-side
            routing.
          </p>

          <h3 className="text-lg font-medium mb-2">nginx.conf</h3>

          <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
            {`server {
    listen 80;

    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri /index.html;
    }
}`}
          </pre>
        </section>

        {/* Build Instructions */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">
            Build & Run
          </h2>

          <h3 className="text-lg font-medium mb-2">Build Docker Image</h3>

          <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
            {`docker build -t react-nginx-app .`}
          </pre>

          <h3 className="text-lg font-medium mt-6 mb-2">Run Container</h3>

          <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
            {`docker run -d -p 80:80 react-nginx-app`}
          </pre>
        </section>

        {/* Benefits */}
        <section>
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">
            Benefits
          </h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Consistent deployment across environments.</li>
            <li>Lightweight production container.</li>
            <li>Fast static file serving with Nginx.</li>
            <li>Easy scalability using container orchestration tools.</li>
            <li>Production-ready deployment workflow.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default App;
