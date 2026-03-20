<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# cloud-native-wallpaper-app
"A high-performance wallpaper downloader built with React and Vite. Containerized with Docker and orchestrated using Kubernetes (kind) to demonstrate a complete Cloud-Native deployment pipeline."

# 🖼️ Wallpaper Downloader (K8s Edition)
A React application built with Vite, containerized with Docker, and orchestrated using Kubernetes (kind).

## 🚀 Features
* **React + Vite**: Fast frontend development.
* **Dockerized**: Multi-stage builds for optimized image size.
* **Kubernetes**: Scalable deployment with 2+ replicas for high availability.

## 🛠️ How to Run Locally
1. **Clone the repo**: `git clone git@github.com:Harihkumar990/cloud-native-wallpaper-app.git`
2. **Build Docker Image**: `docker build -t your-username/wallpaper-downloader:v1 .`
3. **Setup K8s**:
   - `kind create cluster --name wallpaper-cluster`
   - `kind load docker-image your-username/wallpaper-downloader:v1`
   - `kubectl apply -f k8s/deployment.yaml`
4. **Access**: `kubectl port-forward service/wallpaper-service 8080:80`
>>>>>>> 3221d27aaaaeb7f8c5756e97fc44ee723a9a023f
