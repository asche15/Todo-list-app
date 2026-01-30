# Todo App (React + Vite)

Simple todo app built with React, Vite, and Axios. Tasks are stored via a JSON API at http://localhost:3000/todos.

## Features

- Add tasks
- Delete tasks
- Mark tasks as done (client-side)

## Tech Stack

- React
- Vite
- Axios

## Project Structure

- src/components/List.jsx — form and task list
- src/components/subList.jsx — single task item

## Getting Started

1) Install dependencies

	npm install

2) Start the API (JSON server)

This app expects a REST API at http://localhost:3000/todos.
If you do not already have one, you can run a local JSON server in a separate terminal:

		npx json-server --watch db.json --port 3000

Example db.json:

		{
			"todos": [
				{ "id": 1, "task": "Go to church", "completed": false }
			]
		}

3) Run the app

		npm run dev

## Scripts

- npm run dev — start dev server
- npm run build — build for production
- npm run preview — preview production build
- npm run lint — run ESLint

