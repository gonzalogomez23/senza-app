"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type Toast = {
	id: string;
	title?: string;
	message: string;
	variant?: "default" | "success" | "warning" | "error";
	ms?: number;
};
type Ctx = { show: (t: Omit<Toast, "id">) => void; dismiss: (id: string) => void };
const ToastCtx = createContext<Ctx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [items, setItems] = useState<Toast[]>([]);

	const dismiss = useCallback((id: string) => {
		setItems((xs) => xs.filter((x) => x.id !== id));
	}, []);

	const show = useCallback(
		(t: Omit<Toast, "id">) => {
			const id = Math.random().toString(36).slice(2);
			const toast: Toast = { id, ms: 4500, variant: "default", ...t };
			setItems((xs) => [...xs, toast]);
			window.setTimeout(() => dismiss(id), toast.ms);
		},
		[dismiss],
	);

	const value = useMemo(() => ({ show, dismiss }), [show, dismiss]);

	return (
		<ToastCtx.Provider value={value}>
			{children}
			<div className="fixed right-4 top-4 z-50 flex w-80 flex-col gap-2">
				{items.map(({ id, title, message, variant }) => (
					<div
						key={id}
						className={`rounded-lg border p-3 shadow-md
              ${
								variant === "error"
									? "border-red-300 bg-red-50 text-red-800"
									: variant === "success"
										? "border-green-300 bg-green-50 text-green-800"
										: variant === "warning"
											? "border-yellow-300 bg-yellow-50 text-yellow-800"
											: "border-gray-200 bg-white"
							}
            `}
						role="status"
					>
						<div className="flex items-start justify-between gap-3">
							<div>
								{title && <div className="text-sm font-medium">{title}</div>}
								<div className="text-sm">{message}</div>
							</div>
							<button
								type="button"
								onClick={() => dismiss(id)}
								className="rounded px-2 text-xs opacity-60 hover:opacity-100"
								aria-label="Dismiss"
							>
								✕
							</button>
						</div>
					</div>
				))}
			</div>
		</ToastCtx.Provider>
	);
}

export function useToast() {
	const ctx = useContext(ToastCtx);
	if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
	return ctx;
}
