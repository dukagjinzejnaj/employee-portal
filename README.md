# Employee Portal
This is an employee portal built with **React and TypeScript, React Router, Tailwind CSS and FlyonUI.** and it was tested with **Vitest** and **React Testing Library**. This application allows you to do following things:
- Authentication (login with username and password) to the portal
- Searching, creating, downloading and deleting job advertisements and news posts
- Creating and deleting absences and service desk tickets
- Dashboard with an overview of the job advertisements, news posts, absences and service desk tickets
- Changing profile name and profile picture

Everything is saved in your browser until you decide to delete all browser data.

&nbsp;
## Requirements
Before you start, ensure you have the following tools installed:
- **Node.js** and **Node Package Manager (npm)** (for running the portal)

&nbsp;
## Getting Started
Follow these steps to get this application up and running on your local machine.

### 1. Clone the Repository
Start by cloning the repository to your local machine:
```
cd employee-portal
```
```
git clone https://github.com/dukagjinzejnaj/employee-portal.git
```

### 2. Install JavaScript Dependencies
Now, install the required frontend dependencies. First, install the Node Package Manager (npm) if you don't have it already. Then, from the root of the project, run:
```
npm install
```

### 3. Install Tailwind CSS (if needed)
After installing the Node Package Manager (npm) you need to install Tailwind CSS.
```
npm install tailwindcss @tailwindcss/vite
```

### 4. Install FlyonUI (if needed)
After installing Tailwind CSS you need FlyonUI.
```
npm install flyonui
```

### 6. Install React Router (if needed)
After installing FlyonUI you need React Router.
```
npm i react-router
```

### 7. Compile Assets
After installing all the frontend dependencies, compile your assets using the following command:
```
npm run dev
```

### 8. Accessing the Application
Now the portal is running and you can access it it your browser.

&nbsp;
## Optional: For testing the JavaScript codes

### 1. Install Vitest (if needed)
First, install Vitest:
```
npm install -D vitest
```

### 2. Install React Testing Library (if needed)
Next, install React Testing Library:
```
npm install --save-dev @testing-library/react @testing-library/dom @types/react @types/react-dom
```

### 3. Install jest-dom (if needed)
Then, install jest-dom:
```
npm install --save-dev @testing-library/jest-dom
```

### 4. Test
After installing the testing libraries, use the following command:
```
npm run test
```