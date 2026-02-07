import type { Todo } from "../type/todo";

/**
 * Hàm gọi API lấy danh sách Todo
 * @returns Promise<Todo[]>
 */
export const fetchTodos = async (): Promise<Todo[]> => {
  // Gọi API
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");

  // Parse JSON
  const data = await response.json();

  // return
  return data;
};
