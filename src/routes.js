import { Database } from "../database.js";
import { randomUUID } from "node:crypto";
import { buildRoutePath } from "./utils/build-route-path.js";

const database = new Database();

export const routes = [
  {
    method: "GET",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { search } = req.query;
      const tasks = database.select(
        "tasks",
        search
          ? {
              title: search,
              description: search,
            }
          : null
      );
      return res.end(JSON.stringify(tasks));
    },
  },
  {
    method: "POST",
    path: buildRoutePath("/tasks"),
    handler: (req, res) => {
      const { title, description } = req.body;

      if (!title || !description) {
        return res.writeHead(400).end(
          JSON.stringify({
            error: "Title and description are required",
          })
        );
      }

      const completed_at = null;
      const created_at = new Date();
      const updated_at = new Date();
      const task = {
        id: randomUUID(),
        title,
        description,
        completed_at,
        created_at,
        updated_at,
      };
      database.insert("tasks", task);
      return res.writeHead(201).end();
    },
  },
  {
    method: "PUT",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;
      const { title, description } = req.body;

      if (!title || !description) {
        return res.writeHead(400).end(
          JSON.stringify({
            error: "Title and description are required",
          })
        );
      }

      const taskExists = database.findById("tasks", id);

      if (!taskExists) {
        return res.writeHead(404).end(
          JSON.stringify({
            error: "Registro não existe",
          })
        );
      }

      const updated_at = new Date();
      database.update("tasks", id, {
        ...taskExists,
        title,
        description,
        updated_at,
      });
      return res.writeHead(204).end();
    },
  },
  {
    method: "PATCH",
    path: buildRoutePath("/tasks/:id/complete"),
    handler: (req, res) => {
      const { id } = req.params;

      const taskExists = database.findById("tasks", id);

      if (!taskExists) {
        return res.writeHead(404).end(
          JSON.stringify({
            error: "Registro não existe",
          })
        );
      }

      const updated_at = new Date();
      database.update("tasks", id, {
        ...taskExists,
        completed_at: new Date(),
        updated_at,
      });

      return res.writeHead(204).end();
    },
  },
  {
    method: "DELETE",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params;

      const taskExists = database.findById("tasks", id);

      if (!taskExists) {
        return res.writeHead(404).end(
          JSON.stringify({
            error: "Registro não existe",
          })
        );
      }

      database.delete("tasks", id);
      return res.writeHead(204).end();
    },
  },
];
