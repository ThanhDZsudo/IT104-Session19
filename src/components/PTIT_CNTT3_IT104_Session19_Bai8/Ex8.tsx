import React, { useReducer, useState } from "react";

type State = {
    loading: boolean;
    success: boolean;
    error: string | null;
};

type Action =
    | { type: "LOGIN_START" }
    | { type: "LOGIN_SUCCESS" }
    | { type: "LOGIN_ERROR"; payload: string };

const initialState: State = {
    loading: false,
    success: false,
    error: null,
};

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "LOGIN_START":
            return { loading: true, success: false, error: null };
        case "LOGIN_SUCCESS":
            return { loading: false, success: true, error: null };
        case "LOGIN_ERROR":
            return { loading: false, success: false, error: action.payload };
        default:
            return state;
    }
}

export default function LoginForm() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });

        // Giả lập gọi API bằng setTimeout
        setTimeout(() => {
            if (username === "thanh" && password === "123") {
                dispatch({ type: "LOGIN_SUCCESS" });
            } else {
                dispatch({ type: "LOGIN_ERROR", payload: "Sai tài khoản hoặc mật khẩu" });
            }
        }, 1500);
    };

    return (
        <div>
            <h2>Đăng nhập</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    placeholder="Tên người dùng"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={state.loading}
                />
                <br />
                <input
                    type="password"
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={state.loading}

                />
                <br />
                <button
                    type="submit"
                    disabled={state.loading}

                >
                    {state.loading ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>
            </form>

            {/* Hiển thị trạng thái */}
            {state.success && <p style={{ color: "green", marginTop: "10px" }}> Đăng nhập thành công</p>}
            {state.error && <p style={{ color: "red", marginTop: "10px" }}>{state.error}</p>}
        </div>
    );
}