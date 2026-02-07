import { useEffect, useState } from "react"
import type { Todo } from "../type/todo"
import { LoadStatus } from "../enums/enum";
import { fetchTodos } from "../api/api";


const TodoList: React.FC = () => {

    /**
     * State lưu danh sách todo
     */
    const [todos, setTodos] = useState<Todo[]>([]);

    /**
     * State lưu trạng thái load
     */
    const [status, setStatus] = useState<LoadStatus>(LoadStatus.LOADING);

    /**
     * UseEffect chạy 1 lần khi component được mount
     */
    useEffect(() => {
        // Đánh dấu đang loading
        // setStatus(LoadStatus.LOADING);

        // Gọi API
        fetchTodos()
            .then((data) => {
                setTodos(data.slice(0, 10));
                setStatus(LoadStatus.SUCCESS);
            })
            .catch(() => {
                // Xử lý lỗi
                setStatus(LoadStatus.ERROR);
            });

        // Clean up khi component unmount
        return () => {
            console.log("TodoList unmounted");
        };
    }, []);

     return (
        <div>
            <h2>Todo List</h2>
            <p>Status: {status}</p>

            {status === LoadStatus.LOADING && <p>Đang tải...</p>}
            {status === LoadStatus.ERROR && <p>Lỗi khi tải dữ liệu</p>}

            {status === LoadStatus.SUCCESS && (
                <ul>
                    {todos.map(todo => (
                        <li key={todo.id}>
                            {todo.title} {todo.completed ? "✅" : "❌"}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TodoList;